import type { MediaType } from "@enums/media";
import type { AvatarType, IProfile } from "@ptypes/profile.types";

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
  genres?: string[];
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
  genres?: string[];
  watched: boolean;
  rating: number | null;
  comment: string;
  watchedAt: string;
  ratedAt: string | null;
  updatedAt: string;
}

interface IWatchedRecord {
  profileId: string;
  mediaKey: string;
  media: IMediaSnapshot;
  watchedAt: string;
}

interface IWatchlistRecord {
  profileId: string;
  mediaKey: string;
  media: IMediaSnapshot;
  addedAt: string;
}

interface IWatchlistEntry extends IMediaSnapshot {
  key: string;
  profileId: string;
  addedAt: string;
}

interface IRatingRecord {
  profileId: string;
  mediaKey: string;
  media: IMediaSnapshot;
  rating: number;
  ratedAt: string;
  updatedAt: string;
}

interface IGlobalRatingSummary {
  average: number | null;
  count: number;
  media?: IMediaSnapshot;
}

interface IGlobalRankingItem {
  key: string;
  mediaId: number;
  mediaType: MediaType;
  title: string;
  originalTitle: string;
  posterPath: string | null;
  releaseYear: string;
  releaseDate: string;
  average: number;
  count: number;
}

interface IGlobalComment {
  id: string;
  mediaKey: string;
  mediaId: number;
  mediaType: MediaType;
  profileId: string;
  authorName: string;
  authorAvatarType: AvatarType;
  authorAvatarId: string;
  authorAvatarDataUrl: string | null;
  authorRating: number | null;
  text: string;
  createdAt: string;
  updatedAt: string;
}

interface IRateMediaInput {
  media: IMediaSnapshot;
  rating: number | null;
  comment?: string;
}

interface ICollectionStats {
  totalWatched: number;
  watchedMoviesCount: number;
  watchedSeriesCount: number;
  ratedCount: number;
  pendingRatingCount: number;
  averageRating: number | null;
}

interface ICommunityState {
  currentProfile: IProfile | null;
  watched: Record<string, IWatchedRecord>;
  watchlist: Record<string, IWatchlistRecord>;
  ratingsByMedia: Record<string, Record<string, IRatingRecord>>;
  globalRatings: Record<string, IGlobalRatingSummary>;
  comments: IGlobalComment[];
}

export type {
  ICollectionStats,
  ICommunityState,
  IGlobalComment,
  IGlobalRankingItem,
  IGlobalRatingSummary,
  IMediaSnapshot,
  IRateMediaInput,
  IRatingRecord,
  IUserMediaEntry,
  IWatchedRecord,
  IWatchlistEntry,
  IWatchlistRecord,
};
