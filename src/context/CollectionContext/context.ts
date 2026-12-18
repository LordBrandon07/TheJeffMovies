import { createContext, useContext } from "react";

import type { MediaType } from "@enums/media";
import type {
  ICollectionStats,
  IMediaSnapshot,
  IRateMediaInput,
  IUserMediaEntry,
} from "@ptypes/collection.types";

interface ICollectionContextValue {
  entries: IUserMediaEntry[];
  watchedEntries: IUserMediaEntry[];
  watchedMovies: IUserMediaEntry[];
  watchedSeries: IUserMediaEntry[];
  pendingRating: IUserMediaEntry[];
  bestRated: IUserMediaEntry[];
  worstRated: IUserMediaEntry[];
  stats: ICollectionStats;
  getEntry: (
    mediaType: MediaType,
    mediaId: number,
  ) => IUserMediaEntry | undefined;
  markAsWatched: (media: IMediaSnapshot) => IUserMediaEntry | null;
  rateMedia: (input: IRateMediaInput) => IUserMediaEntry | null;
  removeFromWatched: (mediaType: MediaType, mediaId: number) => void;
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
