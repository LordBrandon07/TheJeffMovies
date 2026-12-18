interface ITmdbGenreRaw {
  id: number;
  name: string;
}

interface ITmdbMovieRaw {
  id: number;
  title: string;
  original_title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date?: string;
  genre_ids?: number[];
  original_language: string;
}

interface ITmdbTvRaw {
  id: number;
  name: string;
  original_name: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  first_air_date?: string;
  genre_ids?: number[];
  original_language: string;
}

interface ITmdbMultiRaw {
  id: number;
  media_type: "movie" | "tv" | "person";
  title?: string;
  name?: string;
  original_title?: string;
  original_name?: string;
  overview?: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
  release_date?: string;
  first_air_date?: string;
  genre_ids?: number[];
  original_language?: string;
}

interface ITmdbPagedResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

interface ITmdbCastRaw {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
  order: number;
}

interface ITmdbCrewRaw {
  id: number;
  name: string;
  job: string;
  department: string;
}

interface ITmdbVideoRaw {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
  official: boolean;
}

interface ITmdbProductionCompanyRaw {
  id: number;
  name: string;
}

interface ITmdbCreatorRaw {
  id: number;
  name: string;
}

interface ITmdbCreditsRaw {
  cast: ITmdbCastRaw[];
  crew: ITmdbCrewRaw[];
}

interface ITmdbVideosRaw {
  results: ITmdbVideoRaw[];
}

interface ITmdbMovieDetailRaw {
  id: number;
  title: string;
  original_title: string;
  tagline: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  genres: ITmdbGenreRaw[];
  runtime: number | null;
  status: string;
  origin_country?: string[];
  original_language: string;
  production_companies: ITmdbProductionCompanyRaw[];
  credits?: ITmdbCreditsRaw;
  videos?: ITmdbVideosRaw;
}

interface ITmdbTvDetailRaw {
  id: number;
  name: string;
  original_name: string;
  tagline: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  first_air_date: string;
  genres: ITmdbGenreRaw[];
  episode_run_time: number[];
  number_of_seasons: number;
  number_of_episodes: number;
  status: string;
  origin_country?: string[];
  original_language: string;
  production_companies: ITmdbProductionCompanyRaw[];
  created_by: ITmdbCreatorRaw[];
  credits?: ITmdbCreditsRaw;
  videos?: ITmdbVideosRaw;
}

export type {
  ITmdbCastRaw,
  ITmdbCreditsRaw,
  ITmdbCrewRaw,
  ITmdbGenreRaw,
  ITmdbMovieDetailRaw,
  ITmdbMovieRaw,
  ITmdbMultiRaw,
  ITmdbPagedResponse,
  ITmdbTvDetailRaw,
  ITmdbTvRaw,
  ITmdbVideoRaw,
  ITmdbVideosRaw,
};
