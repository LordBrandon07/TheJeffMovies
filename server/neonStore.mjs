import crypto from "node:crypto";
import { neon } from "@neondatabase/serverless";

const schemaInitPromises = new Map();

function generateId(prefix) {
  if (typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function buildMediaKey(mediaType, mediaId) {
  return `${mediaType}:${mediaId}`;
}

function toIso(value) {
  if (!value) return new Date().toISOString();
  if (value instanceof Date) return value.toISOString();
  return String(value);
}

function mapProfileRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    avatarType: row.avatar_type === "custom" ? "custom" : "preset",
    avatarId: row.avatar_id || "avatar1",
    avatarDataUrl: row.avatar_data_url ?? null,
    createdAt: toIso(row.created_at),
  };
}

async function ensureSchema(databaseUrl, sql) {
  if (!schemaInitPromises.has(databaseUrl)) {
    const promise = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS profiles (
          id TEXT PRIMARY KEY,
          name TEXT NOT NULL,
          avatar_type TEXT NOT NULL DEFAULT 'preset' CHECK (avatar_type IN ('preset', 'custom')),
          avatar_id TEXT NOT NULL DEFAULT 'avatar1',
          avatar_data_url TEXT,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS watched (
          profile_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
          media_type TEXT NOT NULL CHECK (media_type IN ('movie', 'tv')),
          media_id INTEGER NOT NULL,
          media_key TEXT NOT NULL,
          media_snapshot JSONB NOT NULL,
          watched_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          PRIMARY KEY (profile_id, media_type, media_id)
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS watchlist (
          profile_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
          media_type TEXT NOT NULL CHECK (media_type IN ('movie', 'tv')),
          media_id INTEGER NOT NULL,
          media_key TEXT NOT NULL,
          media_snapshot JSONB NOT NULL,
          added_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          PRIMARY KEY (profile_id, media_type, media_id)
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS ratings (
          profile_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
          media_type TEXT NOT NULL CHECK (media_type IN ('movie', 'tv')),
          media_id INTEGER NOT NULL,
          media_key TEXT NOT NULL,
          media_snapshot JSONB NOT NULL,
          rating NUMERIC(4, 2) NOT NULL CHECK (rating >= 1 AND rating <= 10),
          rated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          PRIMARY KEY (profile_id, media_type, media_id)
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS comments (
          id TEXT PRIMARY KEY,
          profile_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
          media_type TEXT NOT NULL CHECK (media_type IN ('movie', 'tv')),
          media_id INTEGER NOT NULL,
          media_key TEXT NOT NULL,
          text TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          UNIQUE (profile_id, media_type, media_id)
        )
      `;
      await sql`CREATE INDEX IF NOT EXISTS idx_ratings_media_key ON ratings(media_key)`;
      await sql`CREATE INDEX IF NOT EXISTS idx_comments_media_key ON comments(media_key)`;
      await sql`CREATE INDEX IF NOT EXISTS idx_watched_profile_id ON watched(profile_id)`;
      await sql`CREATE INDEX IF NOT EXISTS idx_watchlist_profile_id ON watchlist(profile_id)`;
    })().catch((err) => {
      schemaInitPromises.delete(databaseUrl);
      throw err;
    });
    schemaInitPromises.set(databaseUrl, promise);
  }
  await schemaInitPromises.get(databaseUrl);
}

function createNeonStore(databaseUrl) {
  const sql = neon(databaseUrl);

  async function ready() {
    await ensureSchema(databaseUrl, sql);
  }

  async function ensureProfileRow(userId, fallbackName = "Usuario") {
    const cleanName =
      String(fallbackName || "Usuario")
        .trim()
        .slice(0, 30) || "Usuario";
    await sql`
      INSERT INTO profiles (id, name, avatar_type, avatar_id, avatar_data_url)
      VALUES (${userId}, ${cleanName}, 'preset', 'avatar1', NULL)
      ON CONFLICT (id) DO NOTHING
    `;
    const rows = await sql`SELECT * FROM profiles WHERE id = ${userId} LIMIT 1`;
    return mapProfileRow(rows[0]);
  }

  async function getHydratedState(userId) {
    await ready();

    const [profileRows, watchedRows, watchlistRows, ratingRows, commentRows] =
      await Promise.all([
        sql`SELECT * FROM profiles WHERE id = ${userId} LIMIT 1`,
        sql`SELECT * FROM watched WHERE profile_id = ${userId}`,
        sql`SELECT * FROM watchlist WHERE profile_id = ${userId}`,
        sql`SELECT * FROM ratings`,
        sql`
          SELECT
            c.id,
            c.profile_id,
            c.media_type,
            c.media_id,
            c.media_key,
            c.text,
            c.created_at,
            c.updated_at,
            p.name AS author_name,
            p.avatar_type AS author_avatar_type,
            p.avatar_id AS author_avatar_id,
            p.avatar_data_url AS author_avatar_data_url,
            r.rating AS author_rating
          FROM comments c
          LEFT JOIN profiles p ON p.id = c.profile_id
          LEFT JOIN ratings r
            ON r.profile_id = c.profile_id
           AND r.media_type = c.media_type
           AND r.media_id = c.media_id
          ORDER BY c.created_at DESC
        `,
      ]);

    const currentProfile = mapProfileRow(profileRows[0]);

    const watched = {};
    for (const row of watchedRows) {
      watched[row.media_key] = {
        profileId: row.profile_id,
        mediaKey: row.media_key,
        media: row.media_snapshot,
        watchedAt: toIso(row.watched_at),
      };
    }

    const watchlist = {};
    for (const row of watchlistRows) {
      watchlist[row.media_key] = {
        profileId: row.profile_id,
        mediaKey: row.media_key,
        media: row.media_snapshot,
        addedAt: toIso(row.added_at),
      };
    }

    const ratingsByMedia = {};
    const statsByMedia = {};

    for (const row of ratingRows) {
      const numericRating = Number(row.rating);
      if (!Number.isFinite(numericRating)) continue;
      if (!ratingsByMedia[row.media_key]) {
        ratingsByMedia[row.media_key] = {};
      }
      const updatedIso = toIso(row.updated_at);
      ratingsByMedia[row.media_key][row.profile_id] = {
        profileId: row.profile_id,
        mediaKey: row.media_key,
        media: row.media_snapshot,
        rating: numericRating,
        ratedAt: toIso(row.rated_at),
        updatedAt: updatedIso,
      };
      if (!statsByMedia[row.media_key]) {
        statsByMedia[row.media_key] = {
          sum: 0,
          count: 0,
          latestUpdatedAt: "",
          media: undefined,
        };
      }
      const acc = statsByMedia[row.media_key];
      acc.sum += numericRating;
      acc.count += 1;
      if (updatedIso >= acc.latestUpdatedAt) {
        acc.latestUpdatedAt = updatedIso;
        acc.media = row.media_snapshot;
      }
    }

    const globalRatings = {};
    for (const [mediaKey, acc] of Object.entries(statsByMedia)) {
      if (acc.count > 0) {
        globalRatings[mediaKey] = {
          average: Math.round((acc.sum / acc.count) * 100) / 100,
          count: acc.count,
          media: acc.media,
        };
      }
    }

    const comments = commentRows.map((row) => ({
      id: row.id,
      mediaKey: row.media_key,
      mediaId: Number(row.media_id),
      mediaType: row.media_type,
      profileId: row.profile_id,
      authorName: row.author_name ?? "Usuario",
      authorAvatarType:
        row.author_avatar_type === "custom" ? "custom" : "preset",
      authorAvatarId: row.author_avatar_id || "avatar1",
      authorAvatarDataUrl: row.author_avatar_data_url ?? null,
      authorRating:
        row.author_rating !== null && row.author_rating !== undefined
          ? Number(row.author_rating)
          : null,
      text: row.text,
      createdAt: toIso(row.created_at),
      updatedAt: toIso(row.updated_at),
    }));

    return {
      currentProfile,
      watched,
      watchlist,
      ratingsByMedia,
      globalRatings,
      comments,
    };
  }

  async function computeGlobalRatingForMedia(mediaKey) {
    const rows = await sql`
      SELECT rating, media_snapshot, updated_at
      FROM ratings
      WHERE media_key = ${mediaKey}
    `;
    if (rows.length === 0) {
      return { average: null, count: 0, media: undefined };
    }
    let sum = 0;
    let latestUpdatedAt = "";
    let latestMedia;
    for (const row of rows) {
      sum += Number(row.rating);
      const updated = toIso(row.updated_at);
      if (updated >= latestUpdatedAt) {
        latestUpdatedAt = updated;
        latestMedia = row.media_snapshot;
      }
    }
    return {
      average: Math.round((sum / rows.length) * 100) / 100,
      count: rows.length,
      media: latestMedia,
    };
  }

  return {
    getHydratedState,

    async syncProfile(userId, fallbackName) {
      await ready();
      const profile = await ensureProfileRow(userId, fallbackName);
      const state = await getHydratedState(userId);
      return { profile, state };
    },

    async updateProfile(userId, { name, avatarType, avatarId, avatarDataUrl }) {
      await ready();
      await ensureProfileRow(userId, name);
      const rows = await sql`
        UPDATE profiles
        SET
          name = ${name},
          avatar_type = ${avatarType},
          avatar_id = ${avatarId},
          avatar_data_url = ${avatarDataUrl},
          updated_at = NOW()
        WHERE id = ${userId}
        RETURNING *
      `;
      const profile = mapProfileRow(rows[0]);
      const state = await getHydratedState(userId);
      return { profile, state };
    },

    async markWatched(userId, snapshot) {
      await ready();
      await ensureProfileRow(userId);
      const mediaKey = buildMediaKey(snapshot.mediaType, snapshot.mediaId);
      const snapshotJson = JSON.stringify(snapshot);
      await sql`
        INSERT INTO watched (profile_id, media_type, media_id, media_key, media_snapshot)
        VALUES (${userId}, ${snapshot.mediaType}, ${snapshot.mediaId}, ${mediaKey}, ${snapshotJson}::jsonb)
        ON CONFLICT (profile_id, media_type, media_id)
        DO UPDATE SET media_snapshot = EXCLUDED.media_snapshot
      `;
      await sql`
        DELETE FROM watchlist
        WHERE profile_id = ${userId}
          AND media_type = ${snapshot.mediaType}
          AND media_id = ${snapshot.mediaId}
      `;
      return { state: await getHydratedState(userId) };
    },

    async unmarkWatched(userId, mediaType, mediaId) {
      await ready();
      await sql`
        DELETE FROM watched
        WHERE profile_id = ${userId}
          AND media_type = ${mediaType}
          AND media_id = ${mediaId}
      `;
      await sql`
        DELETE FROM ratings
        WHERE profile_id = ${userId}
          AND media_type = ${mediaType}
          AND media_id = ${mediaId}
      `;
      return { state: await getHydratedState(userId) };
    },

    async addToWatchlist(userId, snapshot) {
      await ready();
      await ensureProfileRow(userId);
      const mediaKey = buildMediaKey(snapshot.mediaType, snapshot.mediaId);
      const snapshotJson = JSON.stringify(snapshot);
      await sql`
        INSERT INTO watchlist (profile_id, media_type, media_id, media_key, media_snapshot)
        VALUES (${userId}, ${snapshot.mediaType}, ${snapshot.mediaId}, ${mediaKey}, ${snapshotJson}::jsonb)
        ON CONFLICT (profile_id, media_type, media_id)
        DO UPDATE SET media_snapshot = EXCLUDED.media_snapshot
      `;
      return { state: await getHydratedState(userId) };
    },

    async removeFromWatchlist(userId, mediaType, mediaId) {
      await ready();
      await sql`
        DELETE FROM watchlist
        WHERE profile_id = ${userId}
          AND media_type = ${mediaType}
          AND media_id = ${mediaId}
      `;
      return { state: await getHydratedState(userId) };
    },

    async upsertRating(userId, snapshot, normalizedRating, comment) {
      await ready();
      await ensureProfileRow(userId);
      const mediaKey = buildMediaKey(snapshot.mediaType, snapshot.mediaId);
      const snapshotJson = JSON.stringify(snapshot);

      await sql`
        INSERT INTO ratings (profile_id, media_type, media_id, media_key, media_snapshot, rating)
        VALUES (${userId}, ${snapshot.mediaType}, ${snapshot.mediaId}, ${mediaKey}, ${snapshotJson}::jsonb, ${normalizedRating})
        ON CONFLICT (profile_id, media_type, media_id)
        DO UPDATE SET
          media_snapshot = EXCLUDED.media_snapshot,
          rating = EXCLUDED.rating,
          updated_at = NOW()
      `;

      await sql`
        INSERT INTO watched (profile_id, media_type, media_id, media_key, media_snapshot)
        VALUES (${userId}, ${snapshot.mediaType}, ${snapshot.mediaId}, ${mediaKey}, ${snapshotJson}::jsonb)
        ON CONFLICT (profile_id, media_type, media_id)
        DO UPDATE SET media_snapshot = EXCLUDED.media_snapshot
      `;

      await sql`
        DELETE FROM watchlist
        WHERE profile_id = ${userId}
          AND media_type = ${snapshot.mediaType}
          AND media_id = ${snapshot.mediaId}
      `;

      if (typeof comment === "string") {
        const trimmed = comment.trim().slice(0, 1000);
        if (trimmed) {
          const id = generateId("comment");
          await sql`
            INSERT INTO comments (id, profile_id, media_type, media_id, media_key, text)
            VALUES (${id}, ${userId}, ${snapshot.mediaType}, ${snapshot.mediaId}, ${mediaKey}, ${trimmed})
            ON CONFLICT (profile_id, media_type, media_id)
            DO UPDATE SET text = EXCLUDED.text, updated_at = NOW()
          `;
        } else {
          await sql`
            DELETE FROM comments
            WHERE profile_id = ${userId}
              AND media_type = ${snapshot.mediaType}
              AND media_id = ${snapshot.mediaId}
          `;
        }
      }

      const [globalRating, state] = await Promise.all([
        computeGlobalRatingForMedia(mediaKey),
        getHydratedState(userId),
      ]);
      return { globalRating, state };
    },

    async deleteRating(userId, mediaType, mediaId) {
      await ready();
      const mediaKey = buildMediaKey(mediaType, mediaId);
      await sql`
        DELETE FROM ratings
        WHERE profile_id = ${userId}
          AND media_type = ${mediaType}
          AND media_id = ${mediaId}
      `;
      const [globalRating, state] = await Promise.all([
        computeGlobalRatingForMedia(mediaKey),
        getHydratedState(userId),
      ]);
      return { globalRating, state };
    },

    async getMediaCommunity(userId, mediaType, mediaId) {
      await ready();
      const mediaKey = buildMediaKey(mediaType, mediaId);
      const state = await getHydratedState(userId);
      return {
        globalRating: state.globalRatings[mediaKey] ?? {
          average: null,
          count: 0,
        },
        comments: state.comments.filter((c) => c.mediaKey === mediaKey),
      };
    },

    async upsertComment(userId, snapshot, text) {
      await ready();
      await ensureProfileRow(userId);
      const mediaKey = buildMediaKey(snapshot.mediaType, snapshot.mediaId);
      const id = generateId("comment");
      const rows = await sql`
        INSERT INTO comments (id, profile_id, media_type, media_id, media_key, text)
        VALUES (${id}, ${userId}, ${snapshot.mediaType}, ${snapshot.mediaId}, ${mediaKey}, ${text})
        ON CONFLICT (profile_id, media_type, media_id)
        DO UPDATE SET text = EXCLUDED.text, updated_at = NOW()
        RETURNING *
      `;
      return { comment: rows[0], state: await getHydratedState(userId) };
    },

    async updateComment(userId, commentId, text) {
      await ready();
      const existing =
        await sql`SELECT * FROM comments WHERE id = ${commentId} LIMIT 1`;
      if (existing.length === 0) {
        return { errorStatus: 404, error: "Comentario no encontrado." };
      }
      if (existing[0].profile_id !== userId) {
        return {
          errorStatus: 403,
          error: "No puedes modificar el comentario de otro usuario.",
        };
      }
      const rows = await sql`
        UPDATE comments
        SET text = ${text}, updated_at = NOW()
        WHERE id = ${commentId}
        RETURNING *
      `;
      return { comment: rows[0], state: await getHydratedState(userId) };
    },

    async deleteComment(userId, commentId) {
      await ready();
      const existing =
        await sql`SELECT * FROM comments WHERE id = ${commentId} LIMIT 1`;
      if (existing.length === 0) {
        return { errorStatus: 404, error: "Comentario no encontrado." };
      }
      if (existing[0].profile_id !== userId) {
        return {
          errorStatus: 403,
          error: "No puedes eliminar el comentario de otro usuario.",
        };
      }
      await sql`DELETE FROM comments WHERE id = ${commentId}`;
      return { state: await getHydratedState(userId) };
    },
  };
}

export { createNeonStore };
