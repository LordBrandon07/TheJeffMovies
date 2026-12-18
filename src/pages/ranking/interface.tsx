import { Link } from "react-router-dom";
import {
  ArrowDownWideNarrow,
  ArrowUpNarrowWide,
  Edit3,
  Film,
  Star,
  Trophy,
  Users,
} from "lucide-react";

import { EmptyState } from "@components/feedback/EmptyState";
import { RatingModal } from "@components/modals/RatingModal";
import type { MediaFilter, RankingOrder } from "@enums/media";
import { labels } from "@i18n/labels";
import type { IUserMediaEntry } from "@ptypes/collection.types";
import { buildImageUrl } from "@services/tmdb";
import { formatShortDate, getRatingTone } from "@utils/formatters";

import {
  StyledComment,
  StyledEditBtn,
  StyledHeader,
  StyledInfoCol,
  StyledLeaderboard,
  StyledMetaTop,
  StyledPendingLink,
  StyledPendingNotice,
  StyledPosition,
  StyledPoster,
  StyledPosterFallback,
  StyledRankRow,
  StyledRanking,
  StyledScoreBarFill,
  StyledScoreBarTrack,
  StyledScoreBox,
  StyledScoreCol,
  StyledTitle,
  StyledToggleButton,
  StyledToggleGroup,
  StyledToolbar,
  StyledTypeBadge,
  StyledYear,
} from "./styles";

interface IRankingUIProps {
  hasActiveProfile: boolean;
  onGoToProfiles: () => void;
  onExploreCatalog: () => void;
  onGoToPending: () => void;
  order: RankingOrder;
  onOrderChange: (order: RankingOrder) => void;
  typeFilter: MediaFilter;
  onTypeFilterChange: (filter: MediaFilter) => void;
  items: IUserMediaEntry[];
  totalRatedCount: number;
  pendingCount: number;
  editingEntry: IUserMediaEntry | null;
  onOpenRatingModal: (entry: IUserMediaEntry) => void;
  onCloseRatingModal: () => void;
  onSaveRating: (rating: number | null, comment: string) => void;
  onRemoveEntry: (entry: IUserMediaEntry) => void;
}

const TYPE_OPTIONS: { value: MediaFilter; label: string }[] = [
  { value: "all", label: labels.common.all },
  { value: "movie", label: labels.common.movies },
  { value: "tv", label: labels.common.series },
];

function RankingUI({
  hasActiveProfile,
  onGoToProfiles,
  onExploreCatalog,
  onGoToPending,
  order,
  onOrderChange,
  typeFilter,
  onTypeFilterChange,
  items,
  totalRatedCount,
  pendingCount,
  editingEntry,
  onOpenRatingModal,
  onCloseRatingModal,
  onSaveRating,
  onRemoveEntry,
}: IRankingUIProps) {
  if (!hasActiveProfile) {
    return (
      <StyledRanking>
        <StyledHeader>
          <h1>{labels.ranking.pageTitle}</h1>
          <p>{labels.ranking.pageSubtitle}</p>
        </StyledHeader>
        <EmptyState
          icon={<Users size={24} />}
          title={labels.ranking.noProfileTitle}
          description={labels.ranking.noProfileDescription}
          actionLabel={labels.collection.goToProfiles}
          onAction={onGoToProfiles}
        />
      </StyledRanking>
    );
  }

  return (
    <StyledRanking>
      <StyledHeader>
        <h1>{labels.ranking.pageTitle}</h1>
        <p>{labels.ranking.pageSubtitle}</p>
      </StyledHeader>

      <StyledToolbar>
        <StyledToggleGroup>
          <StyledToggleButton
            type="button"
            $active={order === "best"}
            onClick={() => onOrderChange("best")}
          >
            <ArrowDownWideNarrow size={16} />
            {labels.ranking.orderBest}
          </StyledToggleButton>
          <StyledToggleButton
            type="button"
            $active={order === "worst"}
            onClick={() => onOrderChange("worst")}
          >
            <ArrowUpNarrowWide size={16} />
            {labels.ranking.orderWorst}
          </StyledToggleButton>
        </StyledToggleGroup>

        <StyledToggleGroup>
          {TYPE_OPTIONS.map((option) => (
            <StyledToggleButton
              key={option.value}
              type="button"
              $active={typeFilter === option.value}
              onClick={() => onTypeFilterChange(option.value)}
            >
              {option.label}
            </StyledToggleButton>
          ))}
        </StyledToggleGroup>
      </StyledToolbar>

      {pendingCount > 0 && (
        <StyledPendingNotice>
          <span>
            {labels.ranking.pendingBannerPrefix} <strong>{pendingCount}</strong>{" "}
            {pendingCount === 1
              ? labels.ranking.pendingBannerSingle
              : labels.ranking.pendingBannerPlural}{" "}
            {labels.ranking.pendingBannerSuffix}
          </span>
          <StyledPendingLink type="button" onClick={onGoToPending}>
            {labels.ranking.pendingBannerAction}
          </StyledPendingLink>
        </StyledPendingNotice>
      )}

      {totalRatedCount === 0 ? (
        <EmptyState
          icon={<Trophy size={24} />}
          title={labels.ranking.emptyTitle}
          description={labels.ranking.emptyDescription}
          actionLabel={labels.ranking.exploreCatalog}
          onAction={onExploreCatalog}
        />
      ) : items.length === 0 ? (
        <EmptyState
          icon={<Trophy size={24} />}
          title={labels.ranking.emptyFilteredTitle}
          description={labels.ranking.emptyFilteredDescription}
        />
      ) : (
        <StyledLeaderboard>
          {items.map((entry, index) => {
            const score = entry.rating ?? 0;
            const tone = getRatingTone(score);
            const posterUrl = buildImageUrl(entry.posterPath, "w185");
            return (
              <StyledRankRow key={entry.key}>
                <StyledPosition $isTopThree={order === "best" && index < 3}>
                  #{index + 1}
                </StyledPosition>

                <Link to={`/detail/${entry.mediaType}/${entry.mediaId}`}>
                  {posterUrl ? (
                    <StyledPoster src={posterUrl} alt={entry.title} />
                  ) : (
                    <StyledPosterFallback>
                      <Film size={22} />
                    </StyledPosterFallback>
                  )}
                </Link>

                <StyledInfoCol>
                  <StyledMetaTop>
                    <StyledTypeBadge $mediaType={entry.mediaType}>
                      {entry.mediaType === "movie"
                        ? labels.common.movie
                        : labels.common.tv}
                    </StyledTypeBadge>
                    {entry.releaseYear && (
                      <StyledYear>{entry.releaseYear}</StyledYear>
                    )}
                    {entry.ratedAt && (
                      <StyledYear>
                        · {formatShortDate(entry.ratedAt)}
                      </StyledYear>
                    )}
                  </StyledMetaTop>

                  <Link to={`/detail/${entry.mediaType}/${entry.mediaId}`}>
                    <StyledTitle>{entry.title}</StyledTitle>
                  </Link>

                  <StyledScoreBarTrack>
                    <StyledScoreBarFill $percent={score * 10} $tone={tone} />
                  </StyledScoreBarTrack>

                  {entry.comment && (
                    <StyledComment>{entry.comment}</StyledComment>
                  )}
                </StyledInfoCol>

                <StyledScoreCol>
                  <StyledScoreBox $tone={tone}>
                    <Star size={18} fill="currentColor" />
                    {score}/10
                  </StyledScoreBox>
                  <StyledEditBtn
                    type="button"
                    onClick={() => onOpenRatingModal(entry)}
                  >
                    <Edit3 size={12} />
                    {labels.ranking.editScore}
                  </StyledEditBtn>
                </StyledScoreCol>
              </StyledRankRow>
            );
          })}
        </StyledLeaderboard>
      )}

      <RatingModal
        isOpen={Boolean(editingEntry)}
        media={editingEntry}
        existingEntry={editingEntry ?? undefined}
        onClose={onCloseRatingModal}
        onSave={onSaveRating}
        onRemove={editingEntry ? () => onRemoveEntry(editingEntry) : undefined}
      />
    </StyledRanking>
  );
}

export { RankingUI };
export type { IRankingUIProps };
