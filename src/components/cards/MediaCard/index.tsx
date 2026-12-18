import { CheckCircle2, Clock, Film, Star } from "lucide-react";

import { useCollection } from "@context/CollectionContext";
import { labels } from "@i18n/labels";
import type { IMediaSummary } from "@ptypes/media.types";
import { buildImageUrl } from "@services/tmdb";
import { formatGlobalRating, formatPersonalRating } from "@utils/formatters";

import {
  StyledBody,
  StyledCard,
  StyledGlobalScoreBadge,
  StyledMetaRow,
  StyledPosterBox,
  StyledPosterFallback,
  StyledPosterImg,
  StyledStatusLabel,
  StyledTitle,
  StyledTopBadges,
  StyledTypeBadge,
} from "./styles";

interface IMediaCardProps {
  media: IMediaSummary;
}

function MediaCard({ media }: IMediaCardProps) {
  const { getEntry, getGlobalRating } = useCollection();
  const entry = getEntry(media.mediaType, media.id);
  const globalRating = getGlobalRating(media.mediaType, media.id);
  const posterUrl = buildImageUrl(media.posterPath, "w342");

  const isWatched = Boolean(entry?.watched);
  const userRating = entry?.rating ?? null;
  const typeLabel =
    media.mediaType === "movie" ? labels.common.movie : labels.common.tv;

  const statusTone =
    userRating !== null ? "rated" : isWatched ? "pending" : "none";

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

          {globalRating.average !== null && globalRating.count > 0 ? (
            <StyledGlobalScoreBadge
              $hasScore
              title={`${labels.common.globalScore}: ${formatGlobalRating(globalRating.average)} / 10 (${globalRating.count})`}
            >
              <Star size={11} fill="currentColor" />
              {formatGlobalRating(globalRating.average)} ({globalRating.count})
            </StyledGlobalScoreBadge>
          ) : (
            <StyledGlobalScoreBadge $hasScore={false}>
              {labels.common.noRatingsYet}
            </StyledGlobalScoreBadge>
          )}
        </StyledTopBadges>
      </StyledPosterBox>

      <StyledBody>
        <StyledTitle title={media.title}>{media.title}</StyledTitle>
        <StyledMetaRow>
          <span>{media.releaseYear || labels.common.unknownYear}</span>
          <StyledStatusLabel $tone={statusTone}>
            {userRating !== null ? (
              <>
                <CheckCircle2 size={12} />
                {labels.common.yourScore}: {formatPersonalRating(userRating)}
              </>
            ) : isWatched ? (
              <>
                <Clock size={12} />
                {labels.common.pendingShort}
              </>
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
