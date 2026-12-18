import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const DB_DIR = path.resolve(process.cwd(), "data");
const DB_FILE = path.join(DB_DIR, "thejeffmovies-db.json");

function createEmptyDb() {
  return {
    version: 3,
    profiles: [],
    watched: {},
    watchlist: {},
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
      watchlist:
        parsed.watchlist && typeof parsed.watchlist === "object"
          ? parsed.watchlist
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
    watchlist: db.watchlist[userId] ?? {},
    ratingsByMedia: db.ratings,
    globalRatings,
    comments: enrichedComments,
  };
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

function createJsonStore() {
  return {
    async getHydratedState(userId) {
      return buildHydratedState(readDb(), userId);
    },

    async syncProfile(userId, fallbackName) {
      const db = readDb();
      const profile = ensureUserProfile(db, userId, fallbackName);
      return { profile, state: buildHydratedState(db, userId) };
    },

    async updateProfile(userId, { name, avatarType, avatarId, avatarDataUrl }) {
      const db = readDb();
      const profile = ensureUserProfile(db, userId, name);
      profile.name = name;
      profile.avatarType = avatarType;
      profile.avatarId = avatarId;
      profile.avatarDataUrl = avatarDataUrl;
      writeDb(db);
      return { profile, state: buildHydratedState(db, userId) };
    },

    async markWatched(userId, snapshot) {
      const db = readDb();
      ensureUserProfile(db, userId);
      const mediaKey = buildMediaKey(snapshot.mediaType, snapshot.mediaId);
      if (!db.watched[userId]) db.watched[userId] = {};
      const existing = db.watched[userId][mediaKey];
      db.watched[userId][mediaKey] = {
        profileId: userId,
        mediaKey,
        media: snapshot,
        watchedAt: existing?.watchedAt ?? new Date().toISOString(),
      };
      if (db.watchlist[userId] && mediaKey in db.watchlist[userId]) {
        delete db.watchlist[userId][mediaKey];
      }
      writeDb(db);
      return { state: buildHydratedState(db, userId) };
    },

    async unmarkWatched(userId, mediaType, mediaId) {
      const db = readDb();
      const mediaKey = buildMediaKey(mediaType, mediaId);
      if (db.watched[userId]) delete db.watched[userId][mediaKey];
      if (db.ratings[mediaKey] && userId in db.ratings[mediaKey]) {
        delete db.ratings[mediaKey][userId];
        if (Object.keys(db.ratings[mediaKey]).length === 0) {
          delete db.ratings[mediaKey];
        }
      }
      writeDb(db);
      return { state: buildHydratedState(db, userId) };
    },

    async addToWatchlist(userId, snapshot) {
      const db = readDb();
      ensureUserProfile(db, userId);
      const mediaKey = buildMediaKey(snapshot.mediaType, snapshot.mediaId);
      if (!db.watchlist[userId]) db.watchlist[userId] = {};
      const existing = db.watchlist[userId][mediaKey];
      db.watchlist[userId][mediaKey] = {
        profileId: userId,
        mediaKey,
        media: snapshot,
        addedAt: existing?.addedAt ?? new Date().toISOString(),
      };
      writeDb(db);
      return { state: buildHydratedState(db, userId) };
    },

    async removeFromWatchlist(userId, mediaType, mediaId) {
      const db = readDb();
      const mediaKey = buildMediaKey(mediaType, mediaId);
      if (db.watchlist[userId]) delete db.watchlist[userId][mediaKey];
      writeDb(db);
      return { state: buildHydratedState(db, userId) };
    },

    async upsertRating(userId, snapshot, normalizedRating, comment) {
      const db = readDb();
      ensureUserProfile(db, userId);
      const mediaKey = buildMediaKey(snapshot.mediaType, snapshot.mediaId);
      const now = new Date().toISOString();

      if (!db.ratings[mediaKey]) db.ratings[mediaKey] = {};
      const existingRating = db.ratings[mediaKey][userId];
      db.ratings[mediaKey][userId] = {
        profileId: userId,
        mediaKey,
        media: snapshot,
        rating: normalizedRating,
        ratedAt: existingRating?.ratedAt ?? now,
        updatedAt: now,
      };

      if (!db.watched[userId]) db.watched[userId] = {};
      const existingWatched = db.watched[userId][mediaKey];
      db.watched[userId][mediaKey] = {
        profileId: userId,
        mediaKey,
        media: snapshot,
        watchedAt: existingWatched?.watchedAt ?? now,
      };

      if (db.watchlist[userId] && mediaKey in db.watchlist[userId]) {
        delete db.watchlist[userId][mediaKey];
      }

      if (typeof comment === "string") {
        const trimmedComment = comment.trim().slice(0, 1000);
        const existingIndex = db.comments.findIndex(
          (c) => c.mediaKey === mediaKey && c.profileId === userId,
        );
        if (trimmedComment) {
          if (existingIndex >= 0) {
            db.comments[existingIndex] = {
              ...db.comments[existingIndex],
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
        } else if (existingIndex >= 0) {
          db.comments.splice(existingIndex, 1);
        }
      }

      writeDb(db);
      return {
        globalRating: computeGlobalRatingForMedia(db, mediaKey),
        state: buildHydratedState(db, userId),
      };
    },

    async deleteRating(userId, mediaType, mediaId) {
      const db = readDb();
      const mediaKey = buildMediaKey(mediaType, mediaId);
      if (db.ratings[mediaKey] && userId in db.ratings[mediaKey]) {
        delete db.ratings[mediaKey][userId];
        if (Object.keys(db.ratings[mediaKey]).length === 0) {
          delete db.ratings[mediaKey];
        }
      }
      writeDb(db);
      return {
        globalRating: computeGlobalRatingForMedia(db, mediaKey),
        state: buildHydratedState(db, userId),
      };
    },

    async getMediaCommunity(userId, mediaType, mediaId) {
      const db = readDb();
      const mediaKey = buildMediaKey(mediaType, mediaId);
      const hydrated = buildHydratedState(db, userId);
      return {
        globalRating: hydrated.globalRatings[mediaKey] ?? {
          average: null,
          count: 0,
        },
        comments: hydrated.comments.filter((c) => c.mediaKey === mediaKey),
      };
    },

    async upsertComment(userId, snapshot, text) {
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
      return { comment: saved, state: buildHydratedState(db, userId) };
    },

    async updateComment(userId, commentId, text) {
      const db = readDb();
      const target = db.comments.find((c) => c.id === commentId);
      if (!target) {
        return { errorStatus: 404, error: "Comentario no encontrado." };
      }
      if (target.profileId !== userId) {
        return {
          errorStatus: 403,
          error: "No puedes modificar el comentario de otro usuario.",
        };
      }
      target.text = text;
      target.updatedAt = new Date().toISOString();
      writeDb(db);
      return { comment: target, state: buildHydratedState(db, userId) };
    },

    async deleteComment(userId, commentId) {
      const db = readDb();
      const target = db.comments.find((c) => c.id === commentId);
      if (!target) {
        return { errorStatus: 404, error: "Comentario no encontrado." };
      }
      if (target.profileId !== userId) {
        return {
          errorStatus: 403,
          error: "No puedes eliminar el comentario de otro usuario.",
        };
      }
      db.comments = db.comments.filter((c) => c.id !== commentId);
      writeDb(db);
      return { state: buildHydratedState(db, userId) };
    },
  };
}

export { createJsonStore };
