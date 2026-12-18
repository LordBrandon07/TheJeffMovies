import type { MediaType } from "@enums/media";

interface IMediaSnapshot {
  mediaId: number;
  mediaType: MediaType;
  title: string;
  originalTitle: string;
  posterPath: string | null;
  releaseYear: string;
  releaseDate: string;
  overview: string;
  originalLanguage: string;
}

interface IUserMediaEntry {
  key: string;
  profileId: string;
  mediaId: number;
  mediaType: MediaType;
  title: string;
  originalTitle: string;
  posterPath: string | null;
  releaseYear: string;
  releaseDate: string;
  overview: string;
  originalLanguage: string;
  watched: boolean;
  rating: number | null;
  comment: string;
  watchedAt: string;
  ratedAt: string | null;
  updatedAt: string;
}

interface IRateMediaInput {
  media: IMediaSnapshot;
  rating: number | null;
  comment: string;
}

interface ICollectionStats {
  totalWatched: number;
  watchedMoviesCount: number;
  watchedSeriesCount: number;
  ratedCount: number;
  pendingRatingCount: number;
  averageRating: number | null;
}

export type {
  ICollectionStats,
  IMediaSnapshot,
  IRateMediaInput,
  IUserMediaEntry,
};
