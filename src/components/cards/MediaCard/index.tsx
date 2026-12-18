import { useEffect, useRef, useState, type MouseEvent } from "react";
import {
  Bookmark,
  BookmarkPlus,
  CheckCircle2,
  Clock,
  Film,
  Star,
} from "lucide-react";

import { useCollection } from "@context/CollectionContext";
import { labels } from "@i18n/labels";
import type { IMediaSummary } from "@ptypes/media.types";
import { buildImageUrl } from "@services/tmdb";
import { formatGlobalRating, formatPersonalRating } from "@utils/formatters";
import { toMediaSnapshot } from "@utils/mediaKey";

import {
  StyledBody,
  StyledBookmarkButton,
  StyledBottomRow,
  StyledBottomScrim,
  StyledCard,
  StyledFeedbackToast,
  StyledGlobalScoreBadge,
  StyledMetaRow,
  StyledPosterBox,
  StyledPosterFallback,
  StyledPosterImg,
  StyledStatusLabel,
  StyledTitle,
  StyledTopRow,
  StyledTypeBadge,
} from "./styles";

interface IMediaCardProps {
  media: IMediaSummary;
}

function MediaCard({ media }: IMediaCardProps) {
  const { getEntry, getGlobalRating, isInWatchlist, toggleWatchlist } =
    useCollection();
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isBusy, setIsBusy] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const entry = getEntry(media.mediaType, media.id);
  const globalRating = getGlobalRating(media.mediaType, media.id);
  const saved = isInWatchlist(media.mediaType, media.id);
  const posterUrl = buildImageUrl(media.posterPath, "w342");

  const isWatched = Boolean(entry?.watched);
  const userRating = entry?.rating ?? null;
  const typeLabel =
    media.mediaType === "movie" ? labels.common.movie : labels.common.tv;

  const statusTone =
    userRating !== null ? "rated" : isWatched ? "pending" : "none";

  const handleBookmarkClick = async (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (isBusy) return;

    setIsBusy(true);
    try {
      const added = await toggleWatchlist(toMediaSnapshot(media));
      setFeedback(
        added
          ? labels.watchlist.savedFeedback
          : labels.watchlist.removedFeedback,
      );
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setFeedback(null);
      }, 1800);
    } finally {
      setIsBusy(false);
    }
  };

  const bookmarkLabel = saved
    ? labels.watchlist.removeTooltip
    : labels.watchlist.addTooltip;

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

        <StyledBottomScrim />

        <StyledTopRow>
          <StyledTypeBadge $mediaType={media.mediaType}>
            {typeLabel}
          </StyledTypeBadge>

          {!isWatched && (
            <StyledBookmarkButton
              type="button"
              $active={saved}
              disabled={isBusy}
              onClick={(event) => void handleBookmarkClick(event)}
              title={bookmarkLabel}
              aria-label={bookmarkLabel}
              aria-pressed={saved}
            >
              {saved ? (
                <Bookmark size={15} fill="currentColor" />
              ) : (
                <BookmarkPlus size={16} />
              )}
            </StyledBookmarkButton>
          )}
        </StyledTopRow>

        <StyledBottomRow>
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

          {feedback && <StyledFeedbackToast>{feedback}</StyledFeedbackToast>}
        </StyledBottomRow>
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
