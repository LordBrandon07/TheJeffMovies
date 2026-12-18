import { Link } from "react-router-dom";
import {
  ArrowDownWideNarrow,
  ArrowUpNarrowWide,
  Edit3,
  Film,
  Globe,
  Star,
  Trophy,
  User,
  Users,
} from "lucide-react";

import { EmptyState } from "@components/feedback/EmptyState";
import { RatingModal } from "@components/modals/RatingModal";
import type { MediaFilter, RankingOrder, RankingScope } from "@enums/media";
import { labels } from "@i18n/labels";
import type {
  IGlobalRankingItem,
  IUserMediaEntry,
} from "@ptypes/collection.types";
import { buildImageUrl } from "@services/tmdb";
import {
  formatGlobalRating,
  formatPersonalRating,
  formatRatingCount,
  formatShortDate,
  getRatingTone,
} from "@utils/formatters";

import {
  StyledComment,
  StyledCountLabel,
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
  StyledYourBadge,
} from "./styles";

interface IRankingUIProps {
  scope: RankingScope;
  onScopeChange: (scope: RankingScope) => void;
  hasActiveProfile: boolean;
  onGoToProfiles: () => void;
  onExploreCatalog: () => void;
  onGoToPending: () => void;
  order: RankingOrder;
  onOrderChange: (order: RankingOrder) => void;
  typeFilter: MediaFilter;
  onTypeFilterChange: (filter: MediaFilter) => void;
  globalItems: IGlobalRankingItem[];
  personalItems: IUserMediaEntry[];
  getPersonalScore: (
    mediaType: "movie" | "tv",
    mediaId: number,
  ) => number | null;
  totalGlobalCount: number;
  totalPersonalCount: number;
  pendingCount: number;
  editingEntry: IUserMediaEntry | null;
  onOpenRatingModal: (entry: IUserMediaEntry) => void;
  onCloseRatingModal: () => void;
  onSaveRating: (rating: number | null, comment: string) => void;
  onDeleteRating: (entry: IUserMediaEntry) => void;
  onRemoveEntry: (entry: IUserMediaEntry) => void;
}

const TYPE_OPTIONS: { value: MediaFilter; label: string }[] = [
  { value: "all", label: labels.common.all },
  { value: "movie", label: labels.common.movies },
  { value: "tv", label: labels.common.series },
];

function RankingUI({
  scope,
  onScopeChange,
  hasActiveProfile,
  onGoToProfiles,
  onExploreCatalog,
  onGoToPending,
  order,
  onOrderChange,
  typeFilter,
  onTypeFilterChange,
  globalItems,
  personalItems,
  getPersonalScore,
  totalGlobalCount,
  totalPersonalCount,
  pendingCount,
  editingEntry,
  onOpenRatingModal,
  onCloseRatingModal,
  onSaveRating,
  onDeleteRating,
  onRemoveEntry,
}: IRankingUIProps) {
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
            $active={scope === "global"}
            onClick={() => onScopeChange("global")}
          >
            <Globe size={16} />
            {labels.ranking.scopeGlobal}
          </StyledToggleButton>
          <StyledToggleButton
            type="button"
            $active={scope === "personal"}
            onClick={() => onScopeChange("personal")}
          >
            <User size={16} />
            {labels.ranking.scopePersonal}
          </StyledToggleButton>
        </StyledToggleGroup>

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

      {scope === "personal" && hasActiveProfile && pendingCount > 0 && (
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

      {scope === "global" ? (
        totalGlobalCount === 0 ? (
          <EmptyState
            icon={<Globe size={24} />}
            title={labels.ranking.emptyGlobalTitle}
            description={labels.ranking.emptyGlobalDescription}
            actionLabel={labels.ranking.exploreCatalog}
            onAction={onExploreCatalog}
          />
        ) : globalItems.length === 0 ? (
          <EmptyState
            icon={<Trophy size={24} />}
            title={labels.ranking.emptyFilteredTitle}
            description={labels.ranking.emptyFilteredDescription}
          />
        ) : (
          <StyledLeaderboard>
            {globalItems.map((item, index) => {
              const tone = getRatingTone(item.average);
              const posterUrl = buildImageUrl(item.posterPath, "w185");
              const personalScore = getPersonalScore(
                item.mediaType,
                item.mediaId,
              );

              return (
                <StyledRankRow key={item.key}>
                  <StyledPosition $isTopThree={order === "best" && index < 3}>
                    #{index + 1}
                  </StyledPosition>

                  <Link to={`/detail/${item.mediaType}/${item.mediaId}`}>
                    {posterUrl ? (
                      <StyledPoster src={posterUrl} alt={item.title} />
                    ) : (
                      <StyledPosterFallback>
                        <Film size={22} />
                      </StyledPosterFallback>
                    )}
                  </Link>

                  <StyledInfoCol>
                    <StyledMetaTop>
                      <StyledTypeBadge $mediaType={item.mediaType}>
                        {item.mediaType === "movie"
                          ? labels.common.movie
                          : labels.common.tv}
                      </StyledTypeBadge>
                      {item.releaseYear && (
                        <StyledYear>{item.releaseYear}</StyledYear>
                      )}
                      {personalScore !== null && (
                        <StyledYourBadge>
                          {labels.ranking.yourNotePrefix}:{" "}
                          {formatPersonalRating(personalScore)}
                        </StyledYourBadge>
                      )}
                    </StyledMetaTop>

                    <Link to={`/detail/${item.mediaType}/${item.mediaId}`}>
                      <StyledTitle>{item.title}</StyledTitle>
                    </Link>

                    <StyledScoreBarTrack>
                      <StyledScoreBarFill
                        $percent={item.average * 10}
                        $tone={tone}
                      />
                    </StyledScoreBarTrack>
                  </StyledInfoCol>

                  <StyledScoreCol>
                    <StyledScoreBox $tone={tone}>
                      <Star size={18} fill="currentColor" />
                      {formatGlobalRating(item.average)}/10
                    </StyledScoreBox>
                    <StyledCountLabel>
                      {formatRatingCount(item.count)}
                    </StyledCountLabel>
                  </StyledScoreCol>
                </StyledRankRow>
              );
            })}
          </StyledLeaderboard>
        )
      ) : !hasActiveProfile ? (
        <EmptyState
          icon={<Users size={24} />}
          title={labels.ranking.noProfileTitle}
          description={labels.ranking.noProfileDescription}
          actionLabel={labels.collection.goToProfiles}
          onAction={onGoToProfiles}
        />
      ) : totalPersonalCount === 0 ? (
        <EmptyState
          icon={<Trophy size={24} />}
          title={labels.ranking.emptyTitle}
          description={labels.ranking.emptyDescription}
          actionLabel={labels.ranking.exploreCatalog}
          onAction={onExploreCatalog}
        />
      ) : personalItems.length === 0 ? (
        <EmptyState
          icon={<Trophy size={24} />}
          title={labels.ranking.emptyFilteredTitle}
          description={labels.ranking.emptyFilteredDescription}
        />
      ) : (
        <StyledLeaderboard>
          {personalItems.map((entry, index) => {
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
                    {formatPersonalRating(score)}/10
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
        onDeleteRating={
          editingEntry ? () => onDeleteRating(editingEntry) : undefined
        }
        onRemove={editingEntry ? () => onRemoveEntry(editingEntry) : undefined}
      />
    </StyledRanking>
  );
}

export { RankingUI };
export type { IRankingUIProps };
