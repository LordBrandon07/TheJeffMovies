import { resolveGenreNames } from "@config/genres";
import type { MediaType } from "@enums/media";
import type { IMediaSnapshot } from "@ptypes/collection.types";
import type { IMediaDetail, IMediaSummary } from "@ptypes/media.types";

function buildMediaKey(mediaType: MediaType, mediaId: number): string {
  return `${mediaType}:${mediaId}`;
}

function isMediaDetail(
  media: IMediaSummary | IMediaDetail,
): media is IMediaDetail {
  return "genres" in media && Array.isArray(media.genres);
}

function toMediaSnapshot(media: IMediaSummary | IMediaDetail): IMediaSnapshot {
  const genres = isMediaDetail(media)
    ? media.genres.map((genre) => genre.name).slice(0, 4)
    : resolveGenreNames(media.genreIds);

  return {
    mediaId: media.id,
    mediaType: media.mediaType,
    title: media.title,
    originalTitle: media.originalTitle,
    posterPath: media.posterPath,
    releaseYear: media.releaseYear,
    releaseDate: media.releaseDate,
    overview: media.overview,
    originalLanguage: media.originalLanguage,
    genres,
  };
}

export { buildMediaKey, toMediaSnapshot };
