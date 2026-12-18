import { useCallback, useMemo, useState, type ReactNode } from "react";

import { useProfile } from "@context/ProfileContext";
import type { MediaType } from "@enums/media";
import type {
  ICollectionStats,
  IMediaSnapshot,
  IRateMediaInput,
  IUserMediaEntry,
} from "@ptypes/collection.types";
import {
  getEntriesByProfile,
  removeEntry,
  upsertEntry,
} from "@services/storage";
import { buildMediaKey } from "@utils/mediaKey";
import { sortBestRated, sortWorstRated } from "@utils/ranking";

import { CollectionContext, type ICollectionContextValue } from "./context";

function clampRating(rating: number | null): number | null {
  if (rating === null) {
    return null;
  }
  const rounded = Math.round(rating);
  if (rounded < 1) {
    return 1;
  }
  if (rounded > 10) {
    return 10;
  }
  return rounded;
}

function CollectionStateProvider({
  activeProfileId,
  children,
}: {
  activeProfileId: string | null;
  children: ReactNode;
}) {
  const [entries, setEntries] = useState<IUserMediaEntry[]>(() =>
    activeProfileId ? getEntriesByProfile(activeProfileId) : [],
  );

  const entryMap = useMemo(() => {
    const map = new Map<string, IUserMediaEntry>();
    for (const entry of entries) {
      map.set(entry.key, entry);
    }
    return map;
  }, [entries]);

  const getEntry = useCallback(
    (mediaType: MediaType, mediaId: number): IUserMediaEntry | undefined => {
      return entryMap.get(buildMediaKey(mediaType, mediaId));
    },
    [entryMap],
  );

  const markAsWatched = useCallback(
    (media: IMediaSnapshot): IUserMediaEntry | null => {
      if (!activeProfileId) {
        return null;
      }
      const key = buildMediaKey(media.mediaType, media.mediaId);
      const existing = entryMap.get(key);
      const now = new Date().toISOString();

      const nextEntry: IUserMediaEntry = {
        ...media,
        key,
        profileId: activeProfileId,
        watched: true,
        rating: existing?.rating ?? null,
        comment: existing?.comment ?? "",
        watchedAt: existing?.watchedAt ?? now,
        ratedAt: existing?.ratedAt ?? null,
        updatedAt: now,
      };

      const updated = upsertEntry(activeProfileId, nextEntry);
      setEntries(updated);
      return nextEntry;
    },
    [activeProfileId, entryMap],
  );

  const rateMedia = useCallback(
    (input: IRateMediaInput): IUserMediaEntry | null => {
      if (!activeProfileId) {
        return null;
      }
      const { media, rating, comment } = input;
      const key = buildMediaKey(media.mediaType, media.mediaId);
      const existing = entryMap.get(key);
      const now = new Date().toISOString();
      const normalizedRating = clampRating(rating);

      const nextEntry: IUserMediaEntry = {
        ...media,
        key,
        profileId: activeProfileId,
        watched: true,
        rating: normalizedRating,
        comment: comment.trim(),
        watchedAt: existing?.watchedAt ?? now,
        ratedAt: normalizedRating !== null ? (existing?.ratedAt ?? now) : null,
        updatedAt: now,
      };

      const updated = upsertEntry(activeProfileId, nextEntry);
      setEntries(updated);
      return nextEntry;
    },
    [activeProfileId, entryMap],
  );

  const removeFromWatched = useCallback(
    (mediaType: MediaType, mediaId: number) => {
      if (!activeProfileId) {
        return;
      }
      const updated = removeEntry(activeProfileId, mediaType, mediaId);
      setEntries(updated);
    },
    [activeProfileId],
  );

  const watchedEntries = useMemo(
    () => entries.filter((entry) => entry.watched),
    [entries],
  );

  const watchedMovies = useMemo(
    () => watchedEntries.filter((entry) => entry.mediaType === "movie"),
    [watchedEntries],
  );

  const watchedSeries = useMemo(
    () => watchedEntries.filter((entry) => entry.mediaType === "tv"),
    [watchedEntries],
  );

  const pendingRating = useMemo(
    () => watchedEntries.filter((entry) => entry.rating === null),
    [watchedEntries],
  );

  const bestRated = useMemo(
    () => sortBestRated(watchedEntries),
    [watchedEntries],
  );

  const worstRated = useMemo(
    () => sortWorstRated(watchedEntries),
    [watchedEntries],
  );

  const stats = useMemo<ICollectionStats>(() => {
    const rated = watchedEntries.filter((entry) => entry.rating !== null);
    const sum = rated.reduce((acc, item) => acc + (item.rating ?? 0), 0);
    return {
      totalWatched: watchedEntries.length,
      watchedMoviesCount: watchedMovies.length,
      watchedSeriesCount: watchedSeries.length,
      ratedCount: rated.length,
      pendingRatingCount: pendingRating.length,
      averageRating:
        rated.length > 0 ? Number((sum / rated.length).toFixed(1)) : null,
    };
  }, [
    watchedEntries,
    watchedMovies.length,
    watchedSeries.length,
    pendingRating.length,
  ]);

  const value = useMemo<ICollectionContextValue>(
    () => ({
      entries,
      watchedEntries,
      watchedMovies,
      watchedSeries,
      pendingRating,
      bestRated,
      worstRated,
      stats,
      getEntry,
      markAsWatched,
      rateMedia,
      removeFromWatched,
    }),
    [
      entries,
      watchedEntries,
      watchedMovies,
      watchedSeries,
      pendingRating,
      bestRated,
      worstRated,
      stats,
      getEntry,
      markAsWatched,
      rateMedia,
      removeFromWatched,
    ],
  );

  return (
    <CollectionContext.Provider value={value}>
      {children}
    </CollectionContext.Provider>
  );
}

function CollectionProvider({ children }: { children: ReactNode }) {
  const { activeProfile } = useProfile();
  const activeProfileId = activeProfile?.id ?? null;

  return (
    <CollectionStateProvider
      key={activeProfileId ?? "no-profile"}
      activeProfileId={activeProfileId}
    >
      {children}
    </CollectionStateProvider>
  );
}

export { CollectionProvider };
