import { useCallback, useMemo, type ReactNode } from "react";

import { useProfile } from "@context/ProfileContext";
import type { MediaType } from "@enums/media";
import type {
  ICollectionStats,
  IGlobalComment,
  IGlobalRankingItem,
  IGlobalRatingSummary,
  IMediaSnapshot,
  IRateMediaInput,
  IUserMediaEntry,
} from "@ptypes/collection.types";
import {
  createCommentApi,
  deleteCommentApi,
  deleteRatingApi,
  markWatchedApi,
  removeWatchedApi,
  updateCommentApi,
  upsertRatingApi,
} from "@services/api/communityApi";
import { buildMediaKey } from "@utils/mediaKey";
import {
  sortBestRated,
  sortGlobalBestRated,
  sortGlobalWorstRated,
  sortWorstRated,
} from "@utils/ranking";

import { CollectionContext, type ICollectionContextValue } from "./context";

const EMPTY_GLOBAL_RATING: IGlobalRatingSummary = {
  average: null,
  count: 0,
};

function CollectionProvider({ children }: { children: ReactNode }) {
  const { activeProfile, communityState, applyCommunityState } = useProfile();
  const activeProfileId = activeProfile?.id ?? null;

  const entries = useMemo<IUserMediaEntry[]>(() => {
    if (!activeProfileId) return [];

    const watchedMap = communityState.watchedByProfile[activeProfileId] ?? {};
    const keys = new Set<string>(Object.keys(watchedMap));

    // Also include any key where the profile has a rating (guarantees rated => watched)
    for (const [mediaKey, byProfile] of Object.entries(
      communityState.ratingsByMedia,
    )) {
      if (byProfile && activeProfileId in byProfile) {
        keys.add(mediaKey);
      }
    }

    const list: IUserMediaEntry[] = [];
    for (const key of keys) {
      const watchedRecord = watchedMap[key];
      const ratingRecord =
        communityState.ratingsByMedia[key]?.[activeProfileId];
      const snapshot = watchedRecord?.media ?? ratingRecord?.media;
      if (!snapshot) continue;

      const userComment = communityState.comments.find(
        (c) => c.mediaKey === key && c.profileId === activeProfileId,
      );

      const watchedAt = watchedRecord?.watchedAt ?? ratingRecord?.ratedAt ?? "";
      const updatedAt = ratingRecord?.updatedAt ?? watchedAt;

      list.push({
        ...snapshot,
        key,
        profileId: activeProfileId,
        watched: true,
        rating: ratingRecord?.rating ?? null,
        comment: userComment?.text ?? "",
        watchedAt,
        ratedAt: ratingRecord?.ratedAt ?? null,
        updatedAt,
      });
    }

    return list.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }, [activeProfileId, communityState]);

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

  const getGlobalRating = useCallback(
    (mediaType: MediaType, mediaId: number): IGlobalRatingSummary => {
      const key = buildMediaKey(mediaType, mediaId);
      return communityState.globalRatings[key] ?? EMPTY_GLOBAL_RATING;
    },
    [communityState.globalRatings],
  );

  const getCommentsForMedia = useCallback(
    (mediaType: MediaType, mediaId: number): IGlobalComment[] => {
      const key = buildMediaKey(mediaType, mediaId);
      return communityState.comments.filter((c) => c.mediaKey === key);
    },
    [communityState.comments],
  );

  const getProfileCounts = useCallback(
    (profileId: string): { watchedCount: number; ratedCount: number } => {
      const watchedMap = communityState.watchedByProfile[profileId] ?? {};
      const watchedKeys = new Set<string>(Object.keys(watchedMap));
      let ratedCount = 0;

      for (const [mediaKey, byProfile] of Object.entries(
        communityState.ratingsByMedia,
      )) {
        if (byProfile && profileId in byProfile) {
          watchedKeys.add(mediaKey);
          ratedCount += 1;
        }
      }

      return {
        watchedCount: watchedKeys.size,
        ratedCount,
      };
    },
    [communityState.watchedByProfile, communityState.ratingsByMedia],
  );

  const markAsWatched = useCallback(
    async (media: IMediaSnapshot) => {
      if (!activeProfileId) return;
      const { state } = await markWatchedApi(activeProfileId, media);
      applyCommunityState(state);
    },
    [activeProfileId, applyCommunityState],
  );

  const rateMedia = useCallback(
    async (input: IRateMediaInput) => {
      if (!activeProfileId) return;
      const { media, rating, comment } = input;
      if (rating === null) {
        await markWatchedApi(activeProfileId, media).then(({ state }) =>
          applyCommunityState(state),
        );
        if (typeof comment === "string" && comment.trim()) {
          const { state } = await createCommentApi(
            activeProfileId,
            media,
            comment.trim(),
          );
          applyCommunityState(state);
        }
        return;
      }
      const { state } = await upsertRatingApi({
        profileId: activeProfileId,
        media,
        rating,
        comment,
      });
      applyCommunityState(state);
    },
    [activeProfileId, applyCommunityState],
  );

  const deleteRating = useCallback(
    async (mediaType: MediaType, mediaId: number) => {
      if (!activeProfileId) return;
      const { state } = await deleteRatingApi(
        activeProfileId,
        mediaType,
        mediaId,
      );
      applyCommunityState(state);
    },
    [activeProfileId, applyCommunityState],
  );

  const removeFromWatched = useCallback(
    async (mediaType: MediaType, mediaId: number) => {
      if (!activeProfileId) return;
      const { state } = await removeWatchedApi(
        activeProfileId,
        mediaType,
        mediaId,
      );
      applyCommunityState(state);
    },
    [activeProfileId, applyCommunityState],
  );

  const addComment = useCallback(
    async (media: IMediaSnapshot, text: string) => {
      if (!activeProfileId) return;
      const { state } = await createCommentApi(activeProfileId, media, text);
      applyCommunityState(state);
    },
    [activeProfileId, applyCommunityState],
  );

  const updateComment = useCallback(
    async (commentId: string, text: string) => {
      if (!activeProfileId) return;
      const { state } = await updateCommentApi(
        commentId,
        activeProfileId,
        text,
      );
      applyCommunityState(state);
    },
    [activeProfileId, applyCommunityState],
  );

  const deleteComment = useCallback(
    async (commentId: string) => {
      if (!activeProfileId) return;
      const { state } = await deleteCommentApi(commentId, activeProfileId);
      applyCommunityState(state);
    },
    [activeProfileId, applyCommunityState],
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

  const globalRankingItems = useMemo<IGlobalRankingItem[]>(() => {
    const list: IGlobalRankingItem[] = [];
    for (const [key, summary] of Object.entries(communityState.globalRatings)) {
      if (summary.average === null || summary.count === 0 || !summary.media) {
        continue;
      }
      list.push({
        key,
        mediaId: summary.media.mediaId,
        mediaType: summary.media.mediaType,
        title: summary.media.title,
        originalTitle: summary.media.originalTitle,
        posterPath: summary.media.posterPath,
        releaseYear: summary.media.releaseYear,
        releaseDate: summary.media.releaseDate,
        average: summary.average,
        count: summary.count,
      });
    }
    return list;
  }, [communityState.globalRatings]);

  const globalBestRated = useMemo(
    () => sortGlobalBestRated(globalRankingItems),
    [globalRankingItems],
  );

  const globalWorstRated = useMemo(
    () => sortGlobalWorstRated(globalRankingItems),
    [globalRankingItems],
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
        rated.length > 0 ? Math.round((sum / rated.length) * 100) / 100 : null,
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
      globalBestRated,
      globalWorstRated,
      stats,
      getEntry,
      getGlobalRating,
      getCommentsForMedia,
      getProfileCounts,
      markAsWatched,
      rateMedia,
      deleteRating,
      removeFromWatched,
      addComment,
      updateComment,
      deleteComment,
    }),
    [
      entries,
      watchedEntries,
      watchedMovies,
      watchedSeries,
      pendingRating,
      bestRated,
      worstRated,
      globalBestRated,
      globalWorstRated,
      stats,
      getEntry,
      getGlobalRating,
      getCommentsForMedia,
      getProfileCounts,
      markAsWatched,
      rateMedia,
      deleteRating,
      removeFromWatched,
      addComment,
      updateComment,
      deleteComment,
    ],
  );

  return (
    <CollectionContext.Provider value={value}>
      {children}
    </CollectionContext.Provider>
  );
}

export { CollectionProvider };
