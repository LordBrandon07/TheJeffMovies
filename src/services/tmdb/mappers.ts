import type {
  ICastMember,
  ICrewMember,
  IMediaDetail,
  IMediaSummary,
  IVideoTrailer,
} from "@ptypes/media.types";
import type {
  ITmdbCastRaw,
  ITmdbCrewRaw,
  ITmdbMovieDetailRaw,
  ITmdbMovieRaw,
  ITmdbMultiRaw,
  ITmdbTvDetailRaw,
  ITmdbTvRaw,
  ITmdbVideoRaw,
} from "@ptypes/tmdb.types";

function extractYear(dateStr?: string): string {
  if (!dateStr || dateStr.length < 4) {
    return "";
  }
  return dateStr.slice(0, 4);
}

function mapCast(cast: ITmdbCastRaw[] = []): ICastMember[] {
  return cast
    .slice()
    .sort((a, b) => a.order - b.order)
    .slice(0, 14)
    .map((member) => ({
      id: member.id,
      name: member.name,
      character: member.character || "",
      profilePath: member.profile_path ?? null,
    }));
}

function mapCrew(crew: ITmdbCrewRaw[] = []): ICrewMember[] {
  return crew.slice(0, 20).map((member) => ({
    id: member.id,
    name: member.name,
    job: member.job,
    department: member.department,
  }));
}

function selectBestTrailer(videos: ITmdbVideoRaw[] = []): IVideoTrailer | null {
  const youtubeVideos = videos.filter(
    (video) => video.site.toLowerCase() === "youtube" && Boolean(video.key),
  );

  if (youtubeVideos.length === 0) {
    return null;
  }

  const prioritized =
    youtubeVideos.find((video) => video.type === "Trailer" && video.official) ??
    youtubeVideos.find((video) => video.type === "Trailer") ??
    youtubeVideos.find((video) => video.type === "Teaser") ??
    youtubeVideos[0];

  return {
    id: prioritized.id,
    key: prioritized.key,
    name: prioritized.name,
    site: prioritized.site,
    type: prioritized.type,
    official: prioritized.official,
  };
}

function mapMovieSummary(raw: ITmdbMovieRaw): IMediaSummary {
  const releaseDate = raw.release_date ?? "";
  return {
    id: raw.id,
    mediaType: "movie",
    title: raw.title || raw.original_title,
    originalTitle: raw.original_title || raw.title,
    overview: raw.overview ?? "",
    posterPath: raw.poster_path ?? null,
    backdropPath: raw.backdrop_path ?? null,
    releaseDate,
    releaseYear: extractYear(releaseDate),
    genreIds: raw.genre_ids ?? [],
    originalLanguage: raw.original_language ?? "",
  };
}

function mapTvSummary(raw: ITmdbTvRaw): IMediaSummary {
  const releaseDate = raw.first_air_date ?? "";
  return {
    id: raw.id,
    mediaType: "tv",
    title: raw.name || raw.original_name,
    originalTitle: raw.original_name || raw.name,
    overview: raw.overview ?? "",
    posterPath: raw.poster_path ?? null,
    backdropPath: raw.backdrop_path ?? null,
    releaseDate,
    releaseYear: extractYear(releaseDate),
    genreIds: raw.genre_ids ?? [],
    originalLanguage: raw.original_language ?? "",
  };
}

function mapMultiItem(raw: ITmdbMultiRaw): IMediaSummary | null {
  if (raw.media_type === "movie") {
    const releaseDate = raw.release_date ?? "";
    const title = raw.title ?? raw.original_title ?? "";
    if (!title) {
      return null;
    }
    return {
      id: raw.id,
      mediaType: "movie",
      title,
      originalTitle: raw.original_title ?? title,
      overview: raw.overview ?? "",
      posterPath: raw.poster_path ?? null,
      backdropPath: raw.backdrop_path ?? null,
      releaseDate,
      releaseYear: extractYear(releaseDate),
      genreIds: raw.genre_ids ?? [],
      originalLanguage: raw.original_language ?? "",
    };
  }

  if (raw.media_type === "tv") {
    const releaseDate = raw.first_air_date ?? "";
    const title = raw.name ?? raw.original_name ?? "";
    if (!title) {
      return null;
    }
    return {
      id: raw.id,
      mediaType: "tv",
      title,
      originalTitle: raw.original_name ?? title,
      overview: raw.overview ?? "",
      posterPath: raw.poster_path ?? null,
      backdropPath: raw.backdrop_path ?? null,
      releaseDate,
      releaseYear: extractYear(releaseDate),
      genreIds: raw.genre_ids ?? [],
      originalLanguage: raw.original_language ?? "",
    };
  }

  return null;
}

function mapMovieDetail(raw: ITmdbMovieDetailRaw): IMediaDetail {
  const crew = mapCrew(raw.credits?.crew);
  const directors = Array.from(
    new Set(
      (raw.credits?.crew ?? [])
        .filter((member) => member.job === "Director")
        .map((member) => member.name),
    ),
  );

  return {
    id: raw.id,
    mediaType: "movie",
    title: raw.title || raw.original_title,
    originalTitle: raw.original_title || raw.title,
    tagline: raw.tagline ?? "",
    overview: raw.overview ?? "",
    posterPath: raw.poster_path ?? null,
    backdropPath: raw.backdrop_path ?? null,
    releaseDate: raw.release_date ?? "",
    releaseYear: extractYear(raw.release_date),
    genreIds: raw.genres.map((genre) => genre.id),
    genres: raw.genres,
    runtimeMinutes: raw.runtime ?? null,
    numberOfSeasons: null,
    numberOfEpisodes: null,
    status: raw.status ?? "",
    originCountries: raw.origin_country ?? [],
    originalLanguage: raw.original_language ?? "",
    productionCompanies: raw.production_companies.map(
      (company) => company.name,
    ),
    directors,
    creators: [],
    cast: mapCast(raw.credits?.cast),
    crew,
    trailer: selectBestTrailer(raw.videos?.results),
  };
}

function mapTvDetail(raw: ITmdbTvDetailRaw): IMediaDetail {
  const crew = mapCrew(raw.credits?.crew);
  const creators = raw.created_by.map((creator) => creator.name);
  const directors = Array.from(
    new Set(
      (raw.credits?.crew ?? [])
        .filter(
          (member) =>
            member.job === "Director" || member.job === "Executive Producer",
        )
        .slice(0, 4)
        .map((member) => member.name),
    ),
  );

  return {
    id: raw.id,
    mediaType: "tv",
    title: raw.name || raw.original_name,
    originalTitle: raw.original_name || raw.name,
    tagline: raw.tagline ?? "",
    overview: raw.overview ?? "",
    posterPath: raw.poster_path ?? null,
    backdropPath: raw.backdrop_path ?? null,
    releaseDate: raw.first_air_date ?? "",
    releaseYear: extractYear(raw.first_air_date),
    genreIds: raw.genres.map((genre) => genre.id),
    genres: raw.genres,
    runtimeMinutes: raw.episode_run_time[0] ?? null,
    numberOfSeasons: raw.number_of_seasons ?? null,
    numberOfEpisodes: raw.number_of_episodes ?? null,
    status: raw.status ?? "",
    originCountries: raw.origin_country ?? [],
    originalLanguage: raw.original_language ?? "",
    productionCompanies: raw.production_companies.map(
      (company) => company.name,
    ),
    directors,
    creators,
    cast: mapCast(raw.credits?.cast),
    crew,
    trailer: selectBestTrailer(raw.videos?.results),
  };
}

export {
  mapMovieDetail,
  mapMovieSummary,
  mapMultiItem,
  mapTvDetail,
  mapTvSummary,
};
