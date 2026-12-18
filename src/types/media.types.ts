import type { MediaType } from "@enums/media";

interface IGenre {
  id: number;
  name: string;
}

interface IMediaSummary {
  id: number;
  mediaType: MediaType;
  title: string;
  originalTitle: string;
  overview: string;
  posterPath: string | null;
  backdropPath: string | null;
  releaseDate: string;
  releaseYear: string;
  genreIds: number[];
  originalLanguage: string;
}

interface ICastMember {
  id: number;
  name: string;
  character: string;
  profilePath: string | null;
}

interface ICrewMember {
  id: number;
  name: string;
  job: string;
  department: string;
}

interface IVideoTrailer {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
  official: boolean;
}

interface IMediaDetail extends IMediaSummary {
  tagline: string;
  genres: IGenre[];
  runtimeMinutes: number | null;
  numberOfSeasons: number | null;
  numberOfEpisodes: number | null;
  status: string;
  originCountries: string[];
  productionCompanies: string[];
  directors: string[];
  creators: string[];
  cast: ICastMember[];
  crew: ICrewMember[];
  trailer: IVideoTrailer | null;
}

interface ISearchResponse {
  page: number;
  totalPages: number;
  totalResults: number;
  results: IMediaSummary[];
}

export type {
  ICastMember,
  ICrewMember,
  IGenre,
  IMediaDetail,
  IMediaSummary,
  ISearchResponse,
  IVideoTrailer,
};
