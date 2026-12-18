import type { MediaType } from "@enums/media";
import type { IMediaSummary } from "@ptypes/media.types";
import type { IMediaSnapshot } from "@ptypes/collection.types";

function buildMediaKey(mediaType: MediaType, mediaId: number): string {
  return `${mediaType}:${mediaId}`;
}

function toMediaSnapshot(media: IMediaSummary): IMediaSnapshot {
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
  };
}

export { buildMediaKey, toMediaSnapshot };
