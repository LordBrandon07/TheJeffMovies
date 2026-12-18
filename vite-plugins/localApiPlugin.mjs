import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { verifyToken } from "@clerk/backend";

const DB_DIR = path.resolve(process.cwd(), "data");
const DB_FILE = path.join(DB_DIR, "thejeffmovies-db.json");

const MAX_AVATAR_DATA_URL_LENGTH = 600_000;

function createEmptyDb() {
  return {
    version: 3,
    profiles: [],
    watched: {},
    ratings: {},
    comments: [],
  };
}

function ensureDbFile() {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(
      DB_FILE,
      JSON.stringify(createEmptyDb(), null, 2),
      "utf-8",
    );
  }
}

function readDb() {
  ensureDbFile();
  try {
    const raw = fs.readFileSync(DB_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return {
      version: 3,
      profiles: Array.isArray(parsed.profiles) ? parsed.profiles : [],
      watched:
        parsed.watched && typeof parsed.watched === "object"
          ? parsed.watched
          : {},
      ratings:
        parsed.ratings && typeof parsed.ratings === "object"
          ? parsed.ratings
          : {},
      comments: Array.isArray(parsed.comments) ? parsed.comments : [],
    };
  } catch {
    const empty = createEmptyDb();
    fs.writeFileSync(DB_FILE, JSON.stringify(empty, null, 2), "utf-8");
    return empty;
  }
}

function writeDb(db) {
  ensureDbFile();
  const tempFile = `${DB_FILE}.tmp`;
  fs.writeFileSync(tempFile, JSON.stringify(db, null, 2), "utf-8");
  fs.renameSync(tempFile, DB_FILE);
}

function generateId(prefix) {
  if (typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function buildMediaKey(mediaType, mediaId) {
  return `${mediaType}:${mediaId}`;
}

function validateMediaType(mediaType) {
  return mediaType === "movie" || mediaType === "tv";
}

function validateRatingValue(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return {
      valid: false,
      message: "La calificación debe ser un número válido.",
    };
  }
  if (value < 1 || value > 10) {
    return {
      valid: false,
      message: "La calificación debe estar entre 1 y 10.",
    };
  }
  const scaled = value * 100;
  if (Math.abs(scaled - Math.round(scaled)) > 1e-6) {
    return {
      valid: false,
      message: "La calificación solo permite hasta dos decimales.",
    };
  }
  return {
    valid: true,
    normalized: Math.round(scaled) / 100,
  };
}

function normalizeSnapshot(media) {
  if (!media || typeof media !== "object") {
    return null;
  }
  const mediaId = Number(media.mediaId);
  const mediaType = media.mediaType;
  if (!Number.isFinite(mediaId) || !validateMediaType(mediaType)) {
    return null;
  }
  return {
    mediaId,
    mediaType,
    title: String(media.title ?? "").trim() || "Sin título",
    originalTitle: String(media.originalTitle ?? media.title ?? "").trim(),
    posterPath: media.posterPath ? String(media.posterPath) : null,
    releaseYear: String(media.releaseYear ?? ""),
    releaseDate: String(media.releaseDate ?? ""),
    overview: String(media.overview ?? ""),
    originalLanguage: String(media.originalLanguage ?? ""),
  };
}

function computeGlobalRatingForMedia(db, mediaKey) {
  const mediaRatings = db.ratings[mediaKey];
  if (!mediaRatings || typeof mediaRatings !== "object") {
    return { average: null, count: 0, media: undefined };
  }
  const records = Object.values(mediaRatings).filter(
    (rec) => typeof rec?.rating === "number" && Number.isFinite(rec.rating),
  );
  if (records.length === 0) {
    return { average: null, count: 0, media: undefined };
  }
  const sum = records.reduce((acc, rec) => acc + rec.rating, 0);
  const avg = Math.round((sum / records.length) * 100) / 100;
  const latestMedia = records
    .slice()
    .sort((a, b) =>
      String(b.updatedAt).localeCompare(String(a.updatedAt)),
    )[0]?.media;

  return {
    average: avg,
    count: records.length,
    media: latestMedia,
  };
}

function buildHydratedState(db, userId) {
  const profileMap = new Map(db.profiles.map((p) => [p.id, p]));
  const currentProfile = profileMap.get(userId) ?? null;
  const globalRatings = {};

  for (const mediaKey of Object.keys(db.ratings)) {
    const summary = computeGlobalRatingForMedia(db, mediaKey);
    if (summary.count > 0) {
      globalRatings[mediaKey] = summary;
    }
  }

  const enrichedComments = db.comments
    .map((comment) => {
      const author = profileMap.get(comment.profileId);
      const mediaRatings = db.ratings[comment.mediaKey];
      const authorRatingRecord = mediaRatings
        ? mediaRatings[comment.profileId]
        : undefined;
      return {
        id: comment.id,
        mediaKey: comment.mediaKey,
        mediaId: comment.mediaId,
        mediaType: comment.mediaType,
        profileId: comment.profileId,
        authorName: author?.name ?? "Usuario",
        authorAvatarType: author?.avatarType ?? "preset",
        authorAvatarId: author?.avatarId ?? "avatar1",
        authorAvatarDataUrl: author?.avatarDataUrl ?? null,
        authorRating:
          typeof authorRatingRecord?.rating === "number"
            ? authorRatingRecord.rating
            : null,
        text: comment.text,
        createdAt: comment.createdAt,
        updatedAt: comment.updatedAt,
      };
    })
    .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));

  return {
    currentProfile,
    watched: db.watched[userId] ?? {},
    ratingsByMedia: db.ratings,
    globalRatings,
    comments: enrichedComments,
  };
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let totalSize = 0;
    const maxBytes = 2 * 1024 * 1024;

    req.on("data", (chunk) => {
      totalSize += chunk.length;
      if (totalSize > maxBytes) {
        reject(new Error("BODY_TOO_LARGE"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on("end", () => {
      const raw = Buffer.concat(chunks).toString("utf-8").trim();
      if (!raw) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error("INVALID_JSON"));
      }
    });

    req.on("error", reject);
  });
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(payload));
}

function sanitizeAvatarInput(input) {
  const avatarType = input?.avatarType === "custom" ? "custom" : "preset";
  const avatarId =
    typeof input?.avatarId === "string" &&
    /^avatar[1-4]$/.test(input.avatarId.trim())
      ? input.avatarId.trim()
      : "avatar1";
  let avatarDataUrl = null;
  if (
    avatarType === "custom" &&
    typeof input?.avatarDataUrl === "string" &&
    input.avatarDataUrl.startsWith("data:image/")
  ) {
    if (input.avatarDataUrl.length > MAX_AVATAR_DATA_URL_LENGTH) {
      return { error: "La imagen de perfil excede el tamaño permitido." };
    }
    avatarDataUrl = input.avatarDataUrl;
  }
  return {
    avatarType: avatarDataUrl ? "custom" : "preset",
    avatarId,
    avatarDataUrl,
  };
}

async function authenticateRequest(req, clerkSecretKey) {
  if (!clerkSecretKey) {
    return {
      ok: false,
      status: 503,
      error: "Falta configurar CLERK_SECRET_KEY en el servidor (.env).",
    };
  }

  const authHeader = req.headers.authorization;
  if (typeof authHeader !== "string" || !authHeader.startsWith("Bearer ")) {
    return {
      ok: false,
      status: 401,
      error: "Autenticación requerida.",
    };
  }

  const token = authHeader.slice("Bearer ".length).trim();
  if (!token) {
    return {
      ok: false,
      status: 401,
      error: "Token de sesión vacío.",
    };
  }

  try {
    const payload = await verifyToken(token, { secretKey: clerkSecretKey });
    if (!payload?.sub || typeof payload.sub !== "string") {
      return {
        ok: false,
        status: 401,
        error: "Token de sesión inválido.",
      };
    }
    return { ok: true, userId: payload.sub };
  } catch {
    return {
      ok: false,
      status: 401,
      error: "Sesión inválida o expirada.",
    };
  }
}

function ensureUserProfile(db, userId, fallbackName = "Usuario") {
  let profile = db.profiles.find((p) => p.id === userId);
  if (!profile) {
    const cleanName = String(fallbackName || "Usuario")
      .trim()
      .slice(0, 30);
    profile = {
      id: userId,
      name: cleanName || "Usuario",
      avatarType: "preset",
      avatarId: "avatar1",
      avatarDataUrl: null,
      createdAt: new Date().toISOString(),
    };
    db.profiles.push(profile);
    writeDb(db);
  }
  return profile;
}

function createApiMiddleware(options = {}) {
  const clerkSecretKey =
    options.clerkSecretKey || process.env.CLERK_SECRET_KEY || "";

  return async (req, res, next) => {
    const reqUrl = req.url ?? "";
    if (!reqUrl.startsWith("/api/")) {
      next();
      return;
    }

    const parsedUrl = new URL(reqUrl, "http://localhost");
    const pathname = parsedUrl.pathname;
    const method = (req.method ?? "GET").toUpperCase();

    try {
      const auth = await authenticateRequest(req, clerkSecretKey);
      if (!auth.ok) {
        sendJson(res, auth.status, { error: auth.error });
        return;
      }
      const userId = auth.userId;

      // GET /api/state
      if (method === "GET" && pathname === "/api/state") {
        const db = readDb();
        sendJson(res, 200, buildHydratedState(db, userId));
        return;
      }

      // POST /api/me/sync — Idempotently create/return the single profile for Clerk user.id
      if (method === "POST" && pathname === "/api/me/sync") {
        const body = await readJsonBody(req);
        const db = readDb();
        const rawName = String(body.name ?? "Usuario")
          .trim()
          .slice(0, 30);
        const profile = ensureUserProfile(db, userId, rawName || "Usuario");
        sendJson(res, 200, {
          profile,
          state: buildHydratedState(db, userId),
        });
        return;
      }

      // PUT /api/me/profile — Update only the authenticated user's profile
      if (method === "PUT" && pathname === "/api/me/profile") {
        const body = await readJsonBody(req);
        const name = String(body.name ?? "").trim();
        if (!name || name.length > 30) {
          sendJson(res, 400, {
            error: "El nombre debe tener entre 1 y 30 caracteres.",
          });
          return;
        }
        const avatar = sanitizeAvatarInput(body);
        if (avatar.error) {
          sendJson(res, 400, { error: avatar.error });
          return;
        }
        const db = readDb();
        const profile = ensureUserProfile(db, userId, name);
        profile.name = name;
        profile.avatarType = avatar.avatarType;
        profile.avatarId = avatar.avatarId;
        profile.avatarDataUrl = avatar.avatarDataUrl;
        writeDb(db);
        sendJson(res, 200, {
          profile,
          state: buildHydratedState(db, userId),
        });
        return;
      }

      // POST /api/watched
      if (method === "POST" && pathname === "/api/watched") {
        const body = await readJsonBody(req);
        const snapshot = normalizeSnapshot(body.media);
        if (!snapshot) {
          sendJson(res, 400, { error: "Datos de visualización inválidos." });
          return;
        }
        const db = readDb();
        ensureUserProfile(db, userId);
        const mediaKey = buildMediaKey(snapshot.mediaType, snapshot.mediaId);
        if (!db.watched[userId]) {
          db.watched[userId] = {};
        }
        const existing = db.watched[userId][mediaKey];
        db.watched[userId][mediaKey] = {
          profileId: userId,
          mediaKey,
          media: snapshot,
          watchedAt: existing?.watchedAt ?? new Date().toISOString(),
        };
        writeDb(db);
        sendJson(res, 200, { state: buildHydratedState(db, userId) });
        return;
      }

      // DELETE /api/watched/:mediaType/:mediaId
      const watchedMatch = pathname.match(
        /^\/api\/watched\/(movie|tv)\/(\d+)$/,
      );
      if (watchedMatch && method === "DELETE") {
        const mediaType = watchedMatch[1];
        const mediaId = Number(watchedMatch[2]);
        const db = readDb();
        const mediaKey = buildMediaKey(mediaType, mediaId);
        if (db.watched[userId]) {
          delete db.watched[userId][mediaKey];
        }
        if (db.ratings[mediaKey] && userId in db.ratings[mediaKey]) {
          delete db.ratings[mediaKey][userId];
          if (Object.keys(db.ratings[mediaKey]).length === 0) {
            delete db.ratings[mediaKey];
          }
        }
        writeDb(db);
        sendJson(res, 200, { state: buildHydratedState(db, userId) });
        return;
      }

      // PUT /api/ratings
      if (method === "PUT" && pathname === "/api/ratings") {
        const body = await readJsonBody(req);
        const snapshot = normalizeSnapshot(body.media);
        if (!snapshot) {
          sendJson(res, 400, { error: "Datos de calificación inválidos." });
          return;
        }
        const check = validateRatingValue(Number(body.rating));
        if (!check.valid) {
          sendJson(res, 400, { error: check.message });
          return;
        }

        const db = readDb();
        ensureUserProfile(db, userId);

        const mediaKey = buildMediaKey(snapshot.mediaType, snapshot.mediaId);
        const now = new Date().toISOString();

        // 1. Upsert personal rating
        if (!db.ratings[mediaKey]) {
          db.ratings[mediaKey] = {};
        }
        const existingRating = db.ratings[mediaKey][userId];
        db.ratings[mediaKey][userId] = {
          profileId: userId,
          mediaKey,
          media: snapshot,
          rating: check.normalized,
          ratedAt: existingRating?.ratedAt ?? now,
          updatedAt: now,
        };

        // 2. Automatically mark as watched for this authenticated user
        if (!db.watched[userId]) {
          db.watched[userId] = {};
        }
        const existingWatched = db.watched[userId][mediaKey];
        db.watched[userId][mediaKey] = {
          profileId: userId,
          mediaKey,
          media: snapshot,
          watchedAt: existingWatched?.watchedAt ?? now,
        };

        // 3. Optional comment synchronization
        if (typeof body.comment === "string") {
          const trimmedComment = body.comment.trim().slice(0, 1000);
          const existingCommentIndex = db.comments.findIndex(
            (c) => c.mediaKey === mediaKey && c.profileId === userId,
          );
          if (trimmedComment) {
            if (existingCommentIndex >= 0) {
              db.comments[existingCommentIndex] = {
                ...db.comments[existingCommentIndex],
                text: trimmedComment,
                updatedAt: now,
              };
            } else {
              db.comments.push({
                id: generateId("comment"),
                mediaKey,
                mediaId: snapshot.mediaId,
                mediaType: snapshot.mediaType,
                profileId: userId,
                text: trimmedComment,
                createdAt: now,
                updatedAt: now,
              });
            }
          } else if (existingCommentIndex >= 0) {
            db.comments.splice(existingCommentIndex, 1);
          }
        }

        writeDb(db);
        sendJson(res, 200, {
          globalRating: computeGlobalRatingForMedia(db, mediaKey),
          state: buildHydratedState(db, userId),
        });
        return;
      }

      // DELETE /api/ratings/:mediaType/:mediaId
      const ratingMatch = pathname.match(/^\/api\/ratings\/(movie|tv)\/(\d+)$/);
      if (ratingMatch && method === "DELETE") {
        const mediaType = ratingMatch[1];
        const mediaId = Number(ratingMatch[2]);
        const db = readDb();
        const mediaKey = buildMediaKey(mediaType, mediaId);
        if (db.ratings[mediaKey] && userId in db.ratings[mediaKey]) {
          delete db.ratings[mediaKey][userId];
          if (Object.keys(db.ratings[mediaKey]).length === 0) {
            delete db.ratings[mediaKey];
          }
        }
        // IMPORTANT: Keep item in db.watched[userId]
        writeDb(db);
        sendJson(res, 200, {
          globalRating: computeGlobalRatingForMedia(db, mediaKey),
          state: buildHydratedState(db, userId),
        });
        return;
      }

      // GET /api/media/:mediaType/:mediaId/community
      const communityMatch = pathname.match(
        /^\/api\/media\/(movie|tv)\/(\d+)\/community$/,
      );
      if (communityMatch && method === "GET") {
        const mediaType = communityMatch[1];
        const mediaId = Number(communityMatch[2]);
        const mediaKey = buildMediaKey(mediaType, mediaId);
        const db = readDb();
        const hydrated = buildHydratedState(db, userId);
        sendJson(res, 200, {
          globalRating: hydrated.globalRatings[mediaKey] ?? {
            average: null,
            count: 0,
          },
          comments: hydrated.comments.filter((c) => c.mediaKey === mediaKey),
        });
        return;
      }

      // POST /api/comments
      if (method === "POST" && pathname === "/api/comments") {
        const body = await readJsonBody(req);
        const snapshot = normalizeSnapshot(body.media);
        const text = String(body.text ?? "")
          .trim()
          .slice(0, 1000);
        if (!snapshot || !text) {
          sendJson(res, 400, {
            error: "Contenido y texto del comentario son obligatorios.",
          });
          return;
        }
        const db = readDb();
        ensureUserProfile(db, userId);
        const mediaKey = buildMediaKey(snapshot.mediaType, snapshot.mediaId);
        const now = new Date().toISOString();
        const existingIndex = db.comments.findIndex(
          (c) => c.mediaKey === mediaKey && c.profileId === userId,
        );

        let saved;
        if (existingIndex >= 0) {
          db.comments[existingIndex] = {
            ...db.comments[existingIndex],
            text,
            updatedAt: now,
          };
          saved = db.comments[existingIndex];
        } else {
          saved = {
            id: generateId("comment"),
            mediaKey,
            mediaId: snapshot.mediaId,
            mediaType: snapshot.mediaType,
            profileId: userId,
            text,
            createdAt: now,
            updatedAt: now,
          };
          db.comments.push(saved);
        }

        writeDb(db);
        sendJson(res, 201, {
          comment: saved,
          state: buildHydratedState(db, userId),
        });
        return;
      }

      // PUT /api/comments/:id
      const commentMatch = pathname.match(/^\/api\/comments\/([^/]+)$/);
      if (commentMatch && method === "PUT") {
        const commentId = decodeURIComponent(commentMatch[1]);
        const body = await readJsonBody(req);
        const text = String(body.text ?? "")
          .trim()
          .slice(0, 1000);
        if (!text) {
          sendJson(res, 400, { error: "El comentario no puede estar vacío." });
          return;
        }
        const db = readDb();
        const target = db.comments.find((c) => c.id === commentId);
        if (!target) {
          sendJson(res, 404, { error: "Comentario no encontrado." });
          return;
        }
        if (target.profileId !== userId) {
          sendJson(res, 403, {
            error: "No puedes modificar el comentario de otro usuario.",
          });
          return;
        }
        target.text = text;
        target.updatedAt = new Date().toISOString();
        writeDb(db);
        sendJson(res, 200, {
          comment: target,
          state: buildHydratedState(db, userId),
        });
        return;
      }

      // DELETE /api/comments/:id
      if (commentMatch && method === "DELETE") {
        const commentId = decodeURIComponent(commentMatch[1]);
        const db = readDb();
        const target = db.comments.find((c) => c.id === commentId);
        if (!target) {
          sendJson(res, 404, { error: "Comentario no encontrado." });
          return;
        }
        if (target.profileId !== userId) {
          sendJson(res, 403, {
            error: "No puedes eliminar el comentario de otro usuario.",
          });
          return;
        }
        db.comments = db.comments.filter((c) => c.id !== commentId);
        writeDb(db);
        sendJson(res, 200, { state: buildHydratedState(db, userId) });
        return;
      }

      sendJson(res, 404, { error: "Ruta de API no encontrada." });
    } catch (error) {
      if (error instanceof Error && error.message === "BODY_TOO_LARGE") {
        sendJson(res, 413, { error: "La solicitud excede el tamaño máximo." });
        return;
      }
      if (error instanceof Error && error.message === "INVALID_JSON") {
        sendJson(res, 400, { error: "JSON inválido." });
        return;
      }
      sendJson(res, 500, { error: "Error interno del servidor local." });
    }
  };
}

export function localApiPlugin(options = {}) {
  const middleware = createApiMiddleware(options);
  return {
    name: "thejeffmovies-local-api",
    configureServer(server) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    },
  };
}
