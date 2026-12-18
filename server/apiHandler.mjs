import { verifyToken } from "@clerk/backend";

import { createJsonStore } from "./jsonStore.mjs";
import { createNeonStore } from "./neonStore.mjs";

const MAX_AVATAR_DATA_URL_LENGTH = 600_000;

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
    genres: Array.isArray(media.genres)
      ? media.genres
          .map((g) => String(g).trim())
          .filter(Boolean)
          .slice(0, 4)
      : [],
  };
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

async function readJsonBody(req) {
  if (req.body && typeof req.body === "object") {
    return req.body;
  }
  if (typeof req.body === "string") {
    const trimmed = req.body.trim();
    return trimmed ? JSON.parse(trimmed) : {};
  }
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

function createApiHandler(options = {}) {
  const getClerkSecret = () =>
    options.clerkSecretKey || process.env.CLERK_SECRET_KEY || "";
  const getDatabaseUrl = () =>
    options.databaseUrl || process.env.DATABASE_URL || "";

  let cachedStoreKey = null;
  let cachedStore = null;

  function resolveStore() {
    const databaseUrl = getDatabaseUrl().trim();
    if (!databaseUrl && process.env.VERCEL) {
      return null;
    }
    const key = databaseUrl || "__local_json__";
    if (!cachedStore || cachedStoreKey !== key) {
      cachedStore = databaseUrl
        ? createNeonStore(databaseUrl)
        : createJsonStore();
      cachedStoreKey = key;
    }
    return cachedStore;
  }

  return async function handleApiRequest(req, res, next) {
    const reqUrl = req.url ?? "";
    if (!reqUrl.startsWith("/api/")) {
      if (typeof next === "function") {
        next();
      } else {
        sendJson(res, 404, { error: "Ruta de API no encontrada." });
      }
      return;
    }

    const parsedUrl = new URL(reqUrl, "http://localhost");
    const pathname = parsedUrl.pathname;
    const method = (req.method ?? "GET").toUpperCase();

    try {
      const auth = await authenticateRequest(req, getClerkSecret());
      if (!auth.ok) {
        sendJson(res, auth.status, { error: auth.error });
        return;
      }

      const store = resolveStore();
      if (!store) {
        sendJson(res, 503, {
          error: "Falta configurar DATABASE_URL de Neon en el servidor.",
        });
        return;
      }

      const userId = auth.userId;

      if (method === "GET" && pathname === "/api/state") {
        sendJson(res, 200, await store.getHydratedState(userId));
        return;
      }

      if (method === "POST" && pathname === "/api/me/sync") {
        const body = await readJsonBody(req);
        const rawName = String(body.name ?? "Usuario")
          .trim()
          .slice(0, 30);
        const result = await store.syncProfile(userId, rawName || "Usuario");
        sendJson(res, 200, result);
        return;
      }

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
        const result = await store.updateProfile(userId, { name, ...avatar });
        sendJson(res, 200, result);
        return;
      }

      if (method === "POST" && pathname === "/api/watched") {
        const body = await readJsonBody(req);
        const snapshot = normalizeSnapshot(body.media);
        if (!snapshot) {
          sendJson(res, 400, { error: "Datos de visualización inválidos." });
          return;
        }
        sendJson(res, 200, await store.markWatched(userId, snapshot));
        return;
      }

      const watchedMatch = pathname.match(
        /^\/api\/watched\/(movie|tv)\/(\d+)$/,
      );
      if (watchedMatch && method === "DELETE") {
        const result = await store.unmarkWatched(
          userId,
          watchedMatch[1],
          Number(watchedMatch[2]),
        );
        sendJson(res, 200, result);
        return;
      }

      if (method === "POST" && pathname === "/api/watchlist") {
        const body = await readJsonBody(req);
        const snapshot = normalizeSnapshot(body.media);
        if (!snapshot) {
          sendJson(res, 400, { error: "Datos del contenido inválidos." });
          return;
        }
        sendJson(res, 200, await store.addToWatchlist(userId, snapshot));
        return;
      }

      const watchlistMatch = pathname.match(
        /^\/api\/watchlist\/(movie|tv)\/(\d+)$/,
      );
      if (watchlistMatch && method === "DELETE") {
        const result = await store.removeFromWatchlist(
          userId,
          watchlistMatch[1],
          Number(watchlistMatch[2]),
        );
        sendJson(res, 200, result);
        return;
      }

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
        const result = await store.upsertRating(
          userId,
          snapshot,
          check.normalized,
          body.comment,
        );
        sendJson(res, 200, result);
        return;
      }

      const ratingMatch = pathname.match(/^\/api\/ratings\/(movie|tv)\/(\d+)$/);
      if (ratingMatch && method === "DELETE") {
        const result = await store.deleteRating(
          userId,
          ratingMatch[1],
          Number(ratingMatch[2]),
        );
        sendJson(res, 200, result);
        return;
      }

      const communityMatch = pathname.match(
        /^\/api\/media\/(movie|tv)\/(\d+)\/community$/,
      );
      if (communityMatch && method === "GET") {
        const result = await store.getMediaCommunity(
          userId,
          communityMatch[1],
          Number(communityMatch[2]),
        );
        sendJson(res, 200, result);
        return;
      }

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
        const result = await store.upsertComment(userId, snapshot, text);
        sendJson(res, 201, result);
        return;
      }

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
        const result = await store.updateComment(userId, commentId, text);
        if (result.errorStatus) {
          sendJson(res, result.errorStatus, { error: result.error });
          return;
        }
        sendJson(res, 200, result);
        return;
      }

      if (commentMatch && method === "DELETE") {
        const commentId = decodeURIComponent(commentMatch[1]);
        const result = await store.deleteComment(userId, commentId);
        if (result.errorStatus) {
          sendJson(res, result.errorStatus, { error: result.error });
          return;
        }
        sendJson(res, 200, result);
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
      sendJson(res, 500, { error: "Error interno del servidor." });
    }
  };
}

export { createApiHandler };
