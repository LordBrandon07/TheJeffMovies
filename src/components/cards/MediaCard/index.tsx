import { CheckCircle2, Clock, Film, Star } from "lucide-react";

import { useCollection } from "@context/CollectionContext";
import { labels } from "@i18n/labels";
import type { IMediaSummary } from "@ptypes/media.types";
import { buildImageUrl } from "@services/tmdb";

import {
  StyledBody,
  StyledCard,
  StyledMetaRow,
  StyledPosterBox,
  StyledPosterFallback,
  StyledPosterImg,
  StyledScoreBadge,
  StyledStatusLabel,
  StyledTitle,
  StyledTopBadges,
  StyledTypeBadge,
} from "./styles";

interface IMediaCardProps {
  media: IMediaSummary;
}

function MediaCard({ media }: IMediaCardProps) {
  const { getEntry } = useCollection();
  const entry = getEntry(media.mediaType, media.id);
  const posterUrl = buildImageUrl(media.posterPath, "w342");

  const isWatched = Boolean(entry?.watched);
  const rating = entry?.rating ?? null;
  const typeLabel =
    media.mediaType === "movie" ? labels.common.movie : labels.common.tv;

  const statusTone = rating !== null ? "rated" : isWatched ? "pending" : "none";

  return (
    <StyledCard to={`/detail/${media.mediaType}/${media.id}`}>
      <StyledPosterBox>
        {posterUrl ? (
          <StyledPosterImg src={posterUrl} alt={media.title} loading="lazy" />
        ) : (
          <StyledPosterFallback>
            <Film size={28} />
            <span>{labels.common.noPoster}</span>
          </StyledPosterFallback>
        )}

        <StyledTopBadges>
          <StyledTypeBadge $mediaType={media.mediaType}>
            {typeLabel}
          </StyledTypeBadge>

          {rating !== null && (
            <StyledScoreBadge $tone="rated">
              <Star size={12} fill="currentColor" />
              {rating}/10
            </StyledScoreBadge>
          )}

          {rating === null && isWatched && (
            <StyledScoreBadge $tone="pending">
              <Clock size={12} />
              {labels.common.pendingShort}
            </StyledScoreBadge>
          )}
        </StyledTopBadges>
      </StyledPosterBox>

      <StyledBody>
        <StyledTitle title={media.title}>{media.title}</StyledTitle>
        <StyledMetaRow>
          <span>{media.releaseYear || labels.common.unknownYear}</span>
          <StyledStatusLabel $tone={statusTone}>
            {rating !== null ? (
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                <CheckCircle2 size={12} />
                {labels.common.watched}
              </span>
            ) : isWatched ? (
              labels.common.pendingShort
            ) : (
              labels.common.unrated
            )}
          </StyledStatusLabel>
        </StyledMetaRow>
      </StyledBody>
    </StyledCard>
  );
}

export { MediaCard };
export type { IMediaCardProps };
