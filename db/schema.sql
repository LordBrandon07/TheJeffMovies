-- TheJeffMovies — Esquema relacional para Neon PostgreSQL (us-east-1)
-- Nota: El servidor ejecuta este mismo esquema de forma idempotente al iniciar.

CREATE TABLE IF NOT EXISTS profiles (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  avatar_type TEXT NOT NULL DEFAULT 'preset' CHECK (avatar_type IN ('preset', 'custom')),
  avatar_id TEXT NOT NULL DEFAULT 'avatar1',
  avatar_data_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS watched (
  profile_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  media_type TEXT NOT NULL CHECK (media_type IN ('movie', 'tv')),
  media_id INTEGER NOT NULL,
  media_key TEXT NOT NULL,
  media_snapshot JSONB NOT NULL,
  watched_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (profile_id, media_type, media_id)
);

CREATE TABLE IF NOT EXISTS watchlist (
  profile_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  media_type TEXT NOT NULL CHECK (media_type IN ('movie', 'tv')),
  media_id INTEGER NOT NULL,
  media_key TEXT NOT NULL,
  media_snapshot JSONB NOT NULL,
  added_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (profile_id, media_type, media_id)
);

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
);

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
);

CREATE INDEX IF NOT EXISTS idx_ratings_media_key ON ratings(media_key);
CREATE INDEX IF NOT EXISTS idx_comments_media_key ON comments(media_key);
CREATE INDEX IF NOT EXISTS idx_watched_profile_id ON watched(profile_id);
CREATE INDEX IF NOT EXISTS idx_watchlist_profile_id ON watchlist(profile_id);
