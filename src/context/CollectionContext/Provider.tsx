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
  IWatchlistEntry,
} from "@ptypes/collection.types";
import {
  addToWatchlistApi,
  createCommentApi,
  deleteCommentApi,
  deleteRatingApi,
  markWatchedApi,
  removeFromWatchlistApi,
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
  const { activeProfile, communityState, applyCommunityState, getAuthToken } =
    useProfile();
  const activeProfileId = activeProfile?.id ?? null;

  const entries = useMemo<IUserMediaEntry[]>(() => {
    if (!activeProfileId) return [];

    const watchedMap = communityState.watched ?? {};
    const keys = new Set<string>(Object.keys(watchedMap));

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

  const watchlistEntries = useMemo<IWatchlistEntry[]>(() => {
    if (!activeProfileId) return [];
    const map = communityState.watchlist ?? {};
    return Object.values(map)
      .map((record) => ({
        ...record.media,
        key: record.mediaKey,
        profileId: activeProfileId,
        addedAt: record.addedAt,
      }))
      .sort((a, b) => b.addedAt.localeCompare(a.addedAt));
  }, [activeProfileId, communityState.watchlist]);

  const watchlistKeySet = useMemo(() => {
    return new Set(watchlistEntries.map((item) => item.key));
  }, [watchlistEntries]);

  const getEntry = useCallback(
    (mediaType: MediaType, mediaId: number): IUserMediaEntry | undefined => {
      return entryMap.get(buildMediaKey(mediaType, mediaId));
    },
    [entryMap],
  );

  const isInWatchlist = useCallback(
    (mediaType: MediaType, mediaId: number): boolean => {
      return watchlistKeySet.has(buildMediaKey(mediaType, mediaId));
    },
    [watchlistKeySet],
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

  const markAsWatched = useCallback(
    async (media: IMediaSnapshot) => {
      const token = await getAuthToken();
      if (!token) return;
      const { state } = await markWatchedApi(token, media);
      applyCommunityState(state);
    },
    [getAuthToken, applyCommunityState],
  );

  const addToWatchlist = useCallback(
    async (media: IMediaSnapshot) => {
      const token = await getAuthToken();
      if (!token) return;
      const { state } = await addToWatchlistApi(token, media);
      applyCommunityState(state);
    },
    [getAuthToken, applyCommunityState],
  );

  const removeFromWatchlist = useCallback(
    async (mediaType: MediaType, mediaId: number) => {
      const token = await getAuthToken();
      if (!token) return;
      const { state } = await removeFromWatchlistApi(token, mediaType, mediaId);
      applyCommunityState(state);
    },
    [getAuthToken, applyCommunityState],
  );

  const toggleWatchlist = useCallback(
    async (media: IMediaSnapshot): Promise<boolean> => {
      const key = buildMediaKey(media.mediaType, media.mediaId);
      if (watchlistKeySet.has(key)) {
        await removeFromWatchlist(media.mediaType, media.mediaId);
        return false;
      }
      await addToWatchlist(media);
      return true;
    },
    [watchlistKeySet, addToWatchlist, removeFromWatchlist],
  );

  const rateMedia = useCallback(
    async (input: IRateMediaInput) => {
      const token = await getAuthToken();
      if (!token) return;
      const { media, rating, comment } = input;
      if (rating === null) {
        const { state: watchedState } = await markWatchedApi(token, media);
        applyCommunityState(watchedState);
        if (typeof comment === "string" && comment.trim()) {
          const { state } = await createCommentApi(
            token,
            media,
            comment.trim(),
          );
          applyCommunityState(state);
        }
        return;
      }
      const { state } = await upsertRatingApi(token, {
        media,
        rating,
        comment,
      });
      applyCommunityState(state);
    },
    [getAuthToken, applyCommunityState],
  );

  const deleteRating = useCallback(
    async (mediaType: MediaType, mediaId: number) => {
      const token = await getAuthToken();
      if (!token) return;
      const { state } = await deleteRatingApi(token, mediaType, mediaId);
      applyCommunityState(state);
    },
    [getAuthToken, applyCommunityState],
  );

  const removeFromWatched = useCallback(
    async (mediaType: MediaType, mediaId: number) => {
      const token = await getAuthToken();
      if (!token) return;
      const { state } = await removeWatchedApi(token, mediaType, mediaId);
      applyCommunityState(state);
    },
    [getAuthToken, applyCommunityState],
  );

  const addComment = useCallback(
    async (media: IMediaSnapshot, text: string) => {
      const token = await getAuthToken();
      if (!token) return;
      const { state } = await createCommentApi(token, media, text);
      applyCommunityState(state);
    },
    [getAuthToken, applyCommunityState],
  );

  const updateComment = useCallback(
    async (commentId: string, text: string) => {
      const token = await getAuthToken();
      if (!token) return;
      const { state } = await updateCommentApi(token, commentId, text);
      applyCommunityState(state);
    },
    [getAuthToken, applyCommunityState],
  );

  const deleteComment = useCallback(
    async (commentId: string) => {
      const token = await getAuthToken();
      if (!token) return;
      const { state } = await deleteCommentApi(token, commentId);
      applyCommunityState(state);
    },
    [getAuthToken, applyCommunityState],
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
      watchlistEntries,
      watchlistCount: watchlistEntries.length,
      pendingRating,
      bestRated,
      worstRated,
      globalBestRated,
      globalWorstRated,
      stats,
      getEntry,
      isInWatchlist,
      getGlobalRating,
      getCommentsForMedia,
      markAsWatched,
      addToWatchlist,
      removeFromWatchlist,
      toggleWatchlist,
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
      watchlistEntries,
      pendingRating,
      bestRated,
      worstRated,
      globalBestRated,
      globalWorstRated,
      stats,
      getEntry,
      isInWatchlist,
      getGlobalRating,
      getCommentsForMedia,
      markAsWatched,
      addToWatchlist,
      removeFromWatchlist,
      toggleWatchlist,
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
