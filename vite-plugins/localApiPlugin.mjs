import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const DB_DIR = path.resolve(process.cwd(), "data");
const DB_FILE = path.join(DB_DIR, "thejeffmovies-db.json");

const MAX_AVATAR_DATA_URL_LENGTH = 600_000;

function createEmptyDb() {
  return {
    version: 2,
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
      version: 2,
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

function buildHydratedState(db) {
  const profileMap = new Map(db.profiles.map((p) => [p.id, p]));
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
        authorName: author?.name ?? "Perfil eliminado",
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
    profiles: db.profiles,
    watchedByProfile: db.watched,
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
    typeof input?.avatarId === "string" && input.avatarId.trim()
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

function createApiMiddleware() {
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
      // GET /api/state
      if (method === "GET" && pathname === "/api/state") {
        const db = readDb();
        sendJson(res, 200, buildHydratedState(db));
        return;
      }

      // POST /api/migrate
      if (method === "POST" && pathname === "/api/migrate") {
        const body = await readJsonBody(req);
        const db = readDb();
        const incomingProfiles = Array.isArray(body.profiles)
          ? body.profiles
          : [];
        const incomingCollections =
          body.collections && typeof body.collections === "object"
            ? body.collections
            : {};

        let changed = false;

        for (const p of incomingProfiles) {
          if (!p?.id || !p?.name) continue;
          const exists = db.profiles.some((existing) => existing.id === p.id);
          if (!exists) {
            db.profiles.push({
              id: String(p.id),
              name: String(p.name).trim().slice(0, 30),
              avatarType:
                p.avatarType === "custom" && p.avatarDataUrl
                  ? "custom"
                  : "preset",
              avatarId:
                typeof p.avatarId === "string" &&
                /^avatar[1-4]$/.test(p.avatarId)
                  ? p.avatarId
                  : "avatar1",
              avatarDataUrl:
                p.avatarType === "custom" && typeof p.avatarDataUrl === "string"
                  ? p.avatarDataUrl
                  : null,
              createdAt: p.createdAt || new Date().toISOString(),
            });
            changed = true;
          }
        }

        for (const [profileId, entriesObj] of Object.entries(
          incomingCollections,
        )) {
          if (!entriesObj || typeof entriesObj !== "object") continue;
          if (!db.watched[profileId]) {
            db.watched[profileId] = {};
          }

          for (const rawEntry of Object.values(entriesObj)) {
            const snapshot = normalizeSnapshot(rawEntry);
            if (!snapshot) continue;
            const mediaKey = buildMediaKey(
              snapshot.mediaType,
              snapshot.mediaId,
            );
            const now = new Date().toISOString();

            if (rawEntry.watched && !db.watched[profileId][mediaKey]) {
              db.watched[profileId][mediaKey] = {
                profileId,
                mediaKey,
                media: snapshot,
                watchedAt: rawEntry.watchedAt || now,
              };
              changed = true;
            }

            if (typeof rawEntry.rating === "number") {
              const check = validateRatingValue(rawEntry.rating);
              if (check.valid) {
                if (!db.ratings[mediaKey]) {
                  db.ratings[mediaKey] = {};
                }
                if (!db.ratings[mediaKey][profileId]) {
                  db.ratings[mediaKey][profileId] = {
                    profileId,
                    mediaKey,
                    media: snapshot,
                    rating: check.normalized,
                    ratedAt: rawEntry.ratedAt || now,
                    updatedAt: rawEntry.updatedAt || now,
                  };
                  changed = true;
                }
                if (!db.watched[profileId][mediaKey]) {
                  db.watched[profileId][mediaKey] = {
                    profileId,
                    mediaKey,
                    media: snapshot,
                    watchedAt: rawEntry.watchedAt || rawEntry.ratedAt || now,
                  };
                  changed = true;
                }
              }
            }

            const commentText =
              typeof rawEntry.comment === "string"
                ? rawEntry.comment.trim()
                : "";
            if (commentText) {
              const existsComment = db.comments.some(
                (c) => c.mediaKey === mediaKey && c.profileId === profileId,
              );
              if (!existsComment) {
                db.comments.push({
                  id: generateId("comment"),
                  mediaKey,
                  mediaId: snapshot.mediaId,
                  mediaType: snapshot.mediaType,
                  profileId,
                  text: commentText,
                  createdAt: rawEntry.ratedAt || rawEntry.updatedAt || now,
                  updatedAt: rawEntry.updatedAt || now,
                });
                changed = true;
              }
            }
          }
        }

        if (changed) {
          writeDb(db);
        }
        sendJson(res, 200, buildHydratedState(db));
        return;
      }

      // POST /api/profiles
      if (method === "POST" && pathname === "/api/profiles") {
        const body = await readJsonBody(req);
        const name = String(body.name ?? "").trim();
        if (!name || name.length > 30) {
          sendJson(res, 400, {
            error: "El nombre del perfil debe tener entre 1 y 30 caracteres.",
          });
          return;
        }
        const avatar = sanitizeAvatarInput(body);
        if (avatar.error) {
          sendJson(res, 400, { error: avatar.error });
          return;
        }
        const db = readDb();
        const profile = {
          id: generateId("profile"),
          name,
          avatarType: avatar.avatarType,
          avatarId: avatar.avatarId,
          avatarDataUrl: avatar.avatarDataUrl,
          createdAt: new Date().toISOString(),
        };
        db.profiles.push(profile);
        writeDb(db);
        sendJson(res, 201, { profile, state: buildHydratedState(db) });
        return;
      }

      // PUT /api/profiles/:id
      const profileMatch = pathname.match(/^\/api\/profiles\/([^/]+)$/);
      if (profileMatch && method === "PUT") {
        const profileId = decodeURIComponent(profileMatch[1]);
        const body = await readJsonBody(req);
        const name = String(body.name ?? "").trim();
        if (!name || name.length > 30) {
          sendJson(res, 400, {
            error: "El nombre del perfil debe tener entre 1 y 30 caracteres.",
          });
          return;
        }
        const avatar = sanitizeAvatarInput(body);
        if (avatar.error) {
          sendJson(res, 400, { error: avatar.error });
          return;
        }
        const db = readDb();
        const target = db.profiles.find((p) => p.id === profileId);
        if (!target) {
          sendJson(res, 404, { error: "Perfil no encontrado." });
          return;
        }
        target.name = name;
        target.avatarType = avatar.avatarType;
        target.avatarId = avatar.avatarId;
        target.avatarDataUrl = avatar.avatarDataUrl;
        writeDb(db);
        sendJson(res, 200, { profile: target, state: buildHydratedState(db) });
        return;
      }

      // DELETE /api/profiles/:id
      if (profileMatch && method === "DELETE") {
        const profileId = decodeURIComponent(profileMatch[1]);
        const db = readDb();
        db.profiles = db.profiles.filter((p) => p.id !== profileId);
        delete db.watched[profileId];
        for (const mediaKey of Object.keys(db.ratings)) {
          if (db.ratings[mediaKey] && profileId in db.ratings[mediaKey]) {
            delete db.ratings[mediaKey][profileId];
            if (Object.keys(db.ratings[mediaKey]).length === 0) {
              delete db.ratings[mediaKey];
            }
          }
        }
        db.comments = db.comments.filter((c) => c.profileId !== profileId);
        writeDb(db);
        sendJson(res, 200, { state: buildHydratedState(db) });
        return;
      }

      // POST /api/watched
      if (method === "POST" && pathname === "/api/watched") {
        const body = await readJsonBody(req);
        const profileId = String(body.profileId ?? "").trim();
        const snapshot = normalizeSnapshot(body.media);
        if (!profileId || !snapshot) {
          sendJson(res, 400, { error: "Datos de visualización inválidos." });
          return;
        }
        const db = readDb();
        const mediaKey = buildMediaKey(snapshot.mediaType, snapshot.mediaId);
        if (!db.watched[profileId]) {
          db.watched[profileId] = {};
        }
        const existing = db.watched[profileId][mediaKey];
        db.watched[profileId][mediaKey] = {
          profileId,
          mediaKey,
          media: snapshot,
          watchedAt: existing?.watchedAt ?? new Date().toISOString(),
        };
        writeDb(db);
        sendJson(res, 200, { state: buildHydratedState(db) });
        return;
      }

      // DELETE /api/watched/:mediaType/:mediaId?profileId=...
      const watchedMatch = pathname.match(
        /^\/api\/watched\/(movie|tv)\/(\d+)$/,
      );
      if (watchedMatch && method === "DELETE") {
        const mediaType = watchedMatch[1];
        const mediaId = Number(watchedMatch[2]);
        const profileId = parsedUrl.searchParams.get("profileId")?.trim() ?? "";
        if (!profileId) {
          sendJson(res, 400, { error: "Falta profileId." });
          return;
        }
        const db = readDb();
        const mediaKey = buildMediaKey(mediaType, mediaId);
        if (db.watched[profileId]) {
          delete db.watched[profileId][mediaKey];
        }
        if (db.ratings[mediaKey] && profileId in db.ratings[mediaKey]) {
          delete db.ratings[mediaKey][profileId];
          if (Object.keys(db.ratings[mediaKey]).length === 0) {
            delete db.ratings[mediaKey];
          }
        }
        writeDb(db);
        sendJson(res, 200, { state: buildHydratedState(db) });
        return;
      }

      // PUT /api/ratings
      if (method === "PUT" && pathname === "/api/ratings") {
        const body = await readJsonBody(req);
        const profileId = String(body.profileId ?? "").trim();
        const snapshot = normalizeSnapshot(body.media);
        if (!profileId || !snapshot) {
          sendJson(res, 400, { error: "Datos de calificación inválidos." });
          return;
        }
        const check = validateRatingValue(Number(body.rating));
        if (!check.valid) {
          sendJson(res, 400, { error: check.message });
          return;
        }

        const db = readDb();
        const profileExists = db.profiles.some((p) => p.id === profileId);
        if (!profileExists) {
          sendJson(res, 404, { error: "Perfil no encontrado." });
          return;
        }

        const mediaKey = buildMediaKey(snapshot.mediaType, snapshot.mediaId);
        const now = new Date().toISOString();

        // 1. Upsert personal rating
        if (!db.ratings[mediaKey]) {
          db.ratings[mediaKey] = {};
        }
        const existingRating = db.ratings[mediaKey][profileId];
        db.ratings[mediaKey][profileId] = {
          profileId,
          mediaKey,
          media: snapshot,
          rating: check.normalized,
          ratedAt: existingRating?.ratedAt ?? now,
          updatedAt: now,
        };

        // 2. Automatically mark as watched for this profile
        if (!db.watched[profileId]) {
          db.watched[profileId] = {};
        }
        const existingWatched = db.watched[profileId][mediaKey];
        db.watched[profileId][mediaKey] = {
          profileId,
          mediaKey,
          media: snapshot,
          watchedAt: existingWatched?.watchedAt ?? now,
        };

        // 3. Handle optional comment synchronization
        if (typeof body.comment === "string") {
          const trimmedComment = body.comment.trim().slice(0, 1000);
          const existingCommentIndex = db.comments.findIndex(
            (c) => c.mediaKey === mediaKey && c.profileId === profileId,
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
                profileId,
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
          state: buildHydratedState(db),
        });
        return;
      }

      // DELETE /api/ratings/:mediaType/:mediaId?profileId=...
      const ratingMatch = pathname.match(/^\/api\/ratings\/(movie|tv)\/(\d+)$/);
      if (ratingMatch && method === "DELETE") {
        const mediaType = ratingMatch[1];
        const mediaId = Number(ratingMatch[2]);
        const profileId = parsedUrl.searchParams.get("profileId")?.trim() ?? "";
        if (!profileId) {
          sendJson(res, 400, { error: "Falta profileId." });
          return;
        }
        const db = readDb();
        const mediaKey = buildMediaKey(mediaType, mediaId);
        if (db.ratings[mediaKey] && profileId in db.ratings[mediaKey]) {
          delete db.ratings[mediaKey][profileId];
          if (Object.keys(db.ratings[mediaKey]).length === 0) {
            delete db.ratings[mediaKey];
          }
        }
        // IMPORTANT: Do NOT remove from db.watched[profileId]
        writeDb(db);
        sendJson(res, 200, {
          globalRating: computeGlobalRatingForMedia(db, mediaKey),
          state: buildHydratedState(db),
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
        const hydrated = buildHydratedState(db);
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
        const profileId = String(body.profileId ?? "").trim();
        const snapshot = normalizeSnapshot(body.media);
        const text = String(body.text ?? "")
          .trim()
          .slice(0, 1000);
        if (!profileId || !snapshot || !text) {
          sendJson(res, 400, {
            error: "Perfil, contenido y texto del comentario son obligatorios.",
          });
          return;
        }
        const db = readDb();
        const profileExists = db.profiles.some((p) => p.id === profileId);
        if (!profileExists) {
          sendJson(res, 404, { error: "Perfil no encontrado." });
          return;
        }
        const mediaKey = buildMediaKey(snapshot.mediaType, snapshot.mediaId);
        const now = new Date().toISOString();
        const existingIndex = db.comments.findIndex(
          (c) => c.mediaKey === mediaKey && c.profileId === profileId,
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
            profileId,
            text,
            createdAt: now,
            updatedAt: now,
          };
          db.comments.push(saved);
        }

        writeDb(db);
        sendJson(res, 201, {
          comment: saved,
          state: buildHydratedState(db),
        });
        return;
      }

      // PUT /api/comments/:id
      const commentMatch = pathname.match(/^\/api\/comments\/([^/]+)$/);
      if (commentMatch && method === "PUT") {
        const commentId = decodeURIComponent(commentMatch[1]);
        const body = await readJsonBody(req);
        const profileId = String(body.profileId ?? "").trim();
        const text = String(body.text ?? "")
          .trim()
          .slice(0, 1000);
        if (!profileId || !text) {
          sendJson(res, 400, { error: "Datos del comentario inválidos." });
          return;
        }
        const db = readDb();
        const target = db.comments.find((c) => c.id === commentId);
        if (!target) {
          sendJson(res, 404, { error: "Comentario no encontrado." });
          return;
        }
        if (target.profileId !== profileId) {
          sendJson(res, 403, {
            error: "No puedes modificar el comentario de otro perfil.",
          });
          return;
        }
        target.text = text;
        target.updatedAt = new Date().toISOString();
        writeDb(db);
        sendJson(res, 200, { comment: target, state: buildHydratedState(db) });
        return;
      }

      // DELETE /api/comments/:id?profileId=...
      if (commentMatch && method === "DELETE") {
        const commentId = decodeURIComponent(commentMatch[1]);
        const profileId = parsedUrl.searchParams.get("profileId")?.trim() ?? "";
        if (!profileId) {
          sendJson(res, 400, { error: "Falta profileId." });
          return;
        }
        const db = readDb();
        const target = db.comments.find((c) => c.id === commentId);
        if (!target) {
          sendJson(res, 404, { error: "Comentario no encontrado." });
          return;
        }
        if (target.profileId !== profileId) {
          sendJson(res, 403, {
            error: "No puedes eliminar el comentario de otro perfil.",
          });
          return;
        }
        db.comments = db.comments.filter((c) => c.id !== commentId);
        writeDb(db);
        sendJson(res, 200, { state: buildHydratedState(db) });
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

export function localApiPlugin() {
  const middleware = createApiMiddleware();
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
