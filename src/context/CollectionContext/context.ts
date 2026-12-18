import { createContext, useContext } from "react";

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

interface ICollectionContextValue {
  entries: IUserMediaEntry[];
  watchedEntries: IUserMediaEntry[];
  watchedMovies: IUserMediaEntry[];
  watchedSeries: IUserMediaEntry[];
  watchlistEntries: IWatchlistEntry[];
  watchlistCount: number;
  pendingRating: IUserMediaEntry[];
  bestRated: IUserMediaEntry[];
  worstRated: IUserMediaEntry[];
  globalBestRated: IGlobalRankingItem[];
  globalWorstRated: IGlobalRankingItem[];
  stats: ICollectionStats;
  getEntry: (
    mediaType: MediaType,
    mediaId: number,
  ) => IUserMediaEntry | undefined;
  isInWatchlist: (mediaType: MediaType, mediaId: number) => boolean;
  getGlobalRating: (
    mediaType: MediaType,
    mediaId: number,
  ) => IGlobalRatingSummary;
  getCommentsForMedia: (
    mediaType: MediaType,
    mediaId: number,
  ) => IGlobalComment[];
  markAsWatched: (media: IMediaSnapshot) => Promise<void>;
  addToWatchlist: (media: IMediaSnapshot) => Promise<void>;
  removeFromWatchlist: (mediaType: MediaType, mediaId: number) => Promise<void>;
  toggleWatchlist: (media: IMediaSnapshot) => Promise<boolean>;
  rateMedia: (input: IRateMediaInput) => Promise<void>;
  deleteRating: (mediaType: MediaType, mediaId: number) => Promise<void>;
  removeFromWatched: (mediaType: MediaType, mediaId: number) => Promise<void>;
  addComment: (media: IMediaSnapshot, text: string) => Promise<void>;
  updateComment: (commentId: string, text: string) => Promise<void>;
  deleteComment: (commentId: string) => Promise<void>;
}

const CollectionContext = createContext<ICollectionContextValue | undefined>(
  undefined,
);

function useCollection(): ICollectionContextValue {
  const context = useContext(CollectionContext);
  if (!context) {
    throw new Error(
      "useCollection debe utilizarse dentro de CollectionProvider",
    );
  }
  return context;
}

export { CollectionContext, useCollection };
export type { ICollectionContextValue };
