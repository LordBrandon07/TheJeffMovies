import type { MediaFilter, MediaType } from "@enums/media";
import type {
  IMediaDetail,
  IMediaSummary,
  ISearchResponse,
} from "@ptypes/media.types";
import type {
  ITmdbMovieDetailRaw,
  ITmdbMovieRaw,
  ITmdbMultiRaw,
  ITmdbPagedResponse,
  ITmdbTvDetailRaw,
  ITmdbTvRaw,
} from "@ptypes/tmdb.types";
import { buildMediaKey } from "@utils/mediaKey";

import { tmdbFetch } from "./client";
import {
  mapMovieDetail,
  mapMovieSummary,
  mapMultiItem,
  mapTvDetail,
  mapTvSummary,
} from "./mappers";

async function getPopularMovies(
  page = 1,
  signal?: AbortSignal,
): Promise<ISearchResponse> {
  const data = await tmdbFetch<ITmdbPagedResponse<ITmdbMovieRaw>>(
    "/movie/popular",
    { page },
    { signal },
  );
  return {
    page: data.page,
    totalPages: data.total_pages,
    totalResults: data.total_results,
    results: data.results.map(mapMovieSummary),
  };
}

async function getPopularSeries(
  page = 1,
  signal?: AbortSignal,
): Promise<ISearchResponse> {
  const data = await tmdbFetch<ITmdbPagedResponse<ITmdbTvRaw>>(
    "/tv/popular",
    { page },
    { signal },
  );
  return {
    page: data.page,
    totalPages: data.total_pages,
    totalResults: data.total_results,
    results: data.results.map(mapTvSummary),
  };
}

async function getTrendingAll(
  timeWindow: "day" | "week" = "week",
  signal?: AbortSignal,
): Promise<IMediaSummary[]> {
  const data = await tmdbFetch<ITmdbPagedResponse<ITmdbMultiRaw>>(
    `/trending/all/${timeWindow}`,
    {},
    { signal },
  );
  return data.results
    .map(mapMultiItem)
    .filter((item): item is IMediaSummary => item !== null);
}

async function getUpcomingMovies(
  page = 1,
  signal?: AbortSignal,
): Promise<ISearchResponse> {
  const data = await tmdbFetch<ITmdbPagedResponse<ITmdbMovieRaw>>(
    "/movie/upcoming",
    { page },
    { signal },
  );
  return {
    page: data.page,
    totalPages: data.total_pages,
    totalResults: data.total_results,
    results: data.results.map(mapMovieSummary),
  };
}

async function getRecommendedDiscovery(
  signal?: AbortSignal,
): Promise<IMediaSummary[]> {
  const [moviesRes, seriesRes] = await Promise.all([
    tmdbFetch<ITmdbPagedResponse<ITmdbMovieRaw>>(
      "/discover/movie",
      { sort_by: "popularity.desc", page: 2 },
      { signal },
    ),
    tmdbFetch<ITmdbPagedResponse<ITmdbTvRaw>>(
      "/discover/tv",
      { sort_by: "popularity.desc", page: 2 },
      { signal },
    ),
  ]);

  const movies = moviesRes.results.map(mapMovieSummary);
  const series = seriesRes.results.map(mapTvSummary);
  const combined: IMediaSummary[] = [];
  const seen = new Set<string>();
  const maxLength = Math.max(movies.length, series.length);

  for (let index = 0; index < maxLength; index += 1) {
    const movie = movies[index];
    if (movie) {
      const key = buildMediaKey(movie.mediaType, movie.id);
      if (!seen.has(key)) {
        seen.add(key);
        combined.push(movie);
      }
    }
    const tv = series[index];
    if (tv) {
      const key = buildMediaKey(tv.mediaType, tv.id);
      if (!seen.has(key)) {
        seen.add(key);
        combined.push(tv);
      }
    }
  }

  return combined;
}

async function searchMedia(
  query: string,
  filter: MediaFilter = "all",
  page = 1,
  signal?: AbortSignal,
): Promise<ISearchResponse> {
  const trimmed = query.trim();
  if (!trimmed) {
    return { page: 1, totalPages: 0, totalResults: 0, results: [] };
  }

  if (filter === "movie") {
    const data = await tmdbFetch<ITmdbPagedResponse<ITmdbMovieRaw>>(
      "/search/movie",
      { query: trimmed, page, include_adult: "false" },
      { signal },
    );
    return {
      page: data.page,
      totalPages: data.total_pages,
      totalResults: data.total_results,
      results: data.results.map(mapMovieSummary),
    };
  }

  if (filter === "tv") {
    const data = await tmdbFetch<ITmdbPagedResponse<ITmdbTvRaw>>(
      "/search/tv",
      { query: trimmed, page, include_adult: "false" },
      { signal },
    );
    return {
      page: data.page,
      totalPages: data.total_pages,
      totalResults: data.total_results,
      results: data.results.map(mapTvSummary),
    };
  }

  const data = await tmdbFetch<ITmdbPagedResponse<ITmdbMultiRaw>>(
    "/search/multi",
    { query: trimmed, page, include_adult: "false" },
    { signal },
  );

  return {
    page: data.page,
    totalPages: data.total_pages,
    totalResults: data.total_results,
    results: data.results
      .map(mapMultiItem)
      .filter((item): item is IMediaSummary => item !== null),
  };
}

async function getMediaDetail(
  mediaType: MediaType,
  id: number,
  signal?: AbortSignal,
): Promise<IMediaDetail> {
  if (mediaType === "movie") {
    const data = await tmdbFetch<ITmdbMovieDetailRaw>(
      `/movie/${id}`,
      {
        append_to_response: "credits,videos",
        include_video_language: "es,en,null",
      },
      { signal },
    );
    return mapMovieDetail(data);
  }

  const data = await tmdbFetch<ITmdbTvDetailRaw>(
    `/tv/${id}`,
    {
      append_to_response: "credits,videos",
      include_video_language: "es,en,null",
    },
    { signal },
  );
  return mapTvDetail(data);
}

async function getSimilarMedia(
  mediaType: MediaType,
  id: number,
  signal?: AbortSignal,
): Promise<IMediaSummary[]> {
  if (mediaType === "movie") {
    const data = await tmdbFetch<ITmdbPagedResponse<ITmdbMovieRaw>>(
      `/movie/${id}/recommendations`,
      { page: 1 },
      { signal },
    );
    return data.results.map(mapMovieSummary);
  }

  const data = await tmdbFetch<ITmdbPagedResponse<ITmdbTvRaw>>(
    `/tv/${id}/recommendations`,
    { page: 1 },
    { signal },
  );
  return data.results.map(mapTvSummary);
}

export {
  getMediaDetail,
  getPopularMovies,
  getPopularSeries,
  getRecommendedDiscovery,
  getSimilarMedia,
  getTrendingAll,
  getUpcomingMovies,
  searchMedia,
};
