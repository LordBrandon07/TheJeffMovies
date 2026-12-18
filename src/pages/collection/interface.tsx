import { Link } from "react-router-dom";
import {
  Bookmark,
  Clock,
  Edit3,
  Film,
  Star,
  Trash2,
  Users,
} from "lucide-react";

import { MediaGrid, MediaGridSkeleton } from "@components/cards/MediaGrid";
import { EmptyState } from "@components/feedback/EmptyState";
import { RatingModal } from "@components/modals/RatingModal";
import { colors } from "@design/tokens";
import type { CollectionTab } from "@enums/media";
import { labels } from "@i18n/labels";
import type {
  ICollectionStats,
  IUserMediaEntry,
} from "@ptypes/collection.types";
import type { IMediaSummary } from "@ptypes/media.types";
import { buildImageUrl } from "@services/tmdb";
import { formatGlobalRating, formatPersonalRating } from "@utils/formatters";

import {
  StyledCollection,
  StyledCommentPreview,
  StyledEntriesGrid,
  StyledEntryActions,
  StyledEntryBody,
  StyledEntryCard,
  StyledEntryTitle,
  StyledEntryTop,
  StyledHeader,
  StyledPoster,
  StyledPosterFallback,
  StyledRatingLine,
  StyledSmallBtn,
  StyledStatCard,
  StyledStatsGrid,
  StyledTabButton,
  StyledTabsRow,
  StyledTypePill,
} from "./styles";

interface ICollectionUIProps {
  hasActiveProfile: boolean;
  onGoToProfiles: () => void;
  stats: ICollectionStats;
  activeTab: CollectionTab;
  onTabChange: (tab: CollectionTab) => void;
  watchedItems: IUserMediaEntry[];
  unwatchedItems: IMediaSummary[];
  isLoadingUnwatched: boolean;
  editingEntry: IUserMediaEntry | null;
  onOpenRatingModal: (entry: IUserMediaEntry) => void;
  onCloseRatingModal: () => void;
  onSaveRating: (rating: number | null, comment: string) => void;
  onDeleteRating: (entry: IUserMediaEntry) => void;
  onRemoveEntry: (entry: IUserMediaEntry) => void;
}

const TAB_LIST: { id: CollectionTab; label: string }[] = [
  { id: "all-watched", label: labels.collection.tabs.allWatched },
  { id: "movies", label: labels.collection.tabs.movies },
  { id: "tv", label: labels.collection.tabs.tv },
  { id: "pending-rating", label: labels.collection.tabs.pendingRating },
  { id: "unwatched", label: labels.collection.tabs.unwatched },
];

function getEmptyCopy(tab: CollectionTab): {
  title: string;
  description: string;
} {
  switch (tab) {
    case "movies":
      return {
        title: labels.collection.emptyStates.moviesTitle,
        description: labels.collection.emptyStates.moviesDescription,
      };
    case "tv":
      return {
        title: labels.collection.emptyStates.tvTitle,
        description: labels.collection.emptyStates.tvDescription,
      };
    case "pending-rating":
      return {
        title: labels.collection.emptyStates.pendingTitle,
        description: labels.collection.emptyStates.pendingDescription,
      };
    case "unwatched":
      return {
        title: labels.collection.emptyStates.unwatchedTitle,
        description: labels.collection.emptyStates.unwatchedDescription,
      };
    default:
      return {
        title: labels.collection.emptyStates.allWatchedTitle,
        description: labels.collection.emptyStates.allWatchedDescription,
      };
  }
}

function CollectionUI({
  hasActiveProfile,
  onGoToProfiles,
  stats,
  activeTab,
  onTabChange,
  watchedItems,
  unwatchedItems,
  isLoadingUnwatched,
  editingEntry,
  onOpenRatingModal,
  onCloseRatingModal,
  onSaveRating,
  onDeleteRating,
  onRemoveEntry,
}: ICollectionUIProps) {
  if (!hasActiveProfile) {
    return (
      <StyledCollection>
        <StyledHeader>
          <h1>{labels.collection.pageTitle}</h1>
          <p>{labels.collection.pageSubtitle}</p>
        </StyledHeader>
        <EmptyState
          icon={<Users size={24} />}
          title={labels.collection.noProfileTitle}
          description={labels.collection.noProfileDescription}
          actionLabel={labels.collection.goToProfiles}
          onAction={onGoToProfiles}
        />
      </StyledCollection>
    );
  }

  const emptyCopy = getEmptyCopy(activeTab);

  return (
    <StyledCollection>
      <StyledHeader>
        <h1>{labels.collection.pageTitle}</h1>
        <p>{labels.collection.pageSubtitle}</p>
      </StyledHeader>

      <StyledStatsGrid>
        <StyledStatCard>
          <span>{labels.collection.stats.totalWatched}</span>
          <strong>{stats.totalWatched}</strong>
        </StyledStatCard>
        <StyledStatCard>
          <span>{labels.collection.stats.movies}</span>
          <strong>{stats.watchedMoviesCount}</strong>
        </StyledStatCard>
        <StyledStatCard>
          <span>{labels.collection.stats.series}</span>
          <strong>{stats.watchedSeriesCount}</strong>
        </StyledStatCard>
        <StyledStatCard>
          <span>{labels.collection.stats.pending}</span>
          <strong>{stats.pendingRatingCount}</strong>
        </StyledStatCard>
        <StyledStatCard>
          <span>{labels.collection.stats.average}</span>
          <strong>
            {stats.averageRating !== null
              ? `${formatGlobalRating(stats.averageRating)}/10`
              : "—"}
          </strong>
        </StyledStatCard>
      </StyledStatsGrid>

      <StyledTabsRow>
        {TAB_LIST.map((tab) => (
          <StyledTabButton
            key={tab.id}
            type="button"
            $active={activeTab === tab.id}
            onClick={() => onTabChange(tab.id)}
          >
            {tab.label}
          </StyledTabButton>
        ))}
      </StyledTabsRow>

      {activeTab === "unwatched" ? (
        isLoadingUnwatched ? (
          <MediaGridSkeleton count={10} />
        ) : unwatchedItems.length === 0 ? (
          <EmptyState
            icon={<Bookmark size={24} />}
            title={emptyCopy.title}
            description={emptyCopy.description}
          />
        ) : (
          <MediaGrid items={unwatchedItems} />
        )
      ) : watchedItems.length === 0 ? (
        <EmptyState
          icon={<Bookmark size={24} />}
          title={emptyCopy.title}
          description={emptyCopy.description}
        />
      ) : (
        <StyledEntriesGrid>
          {watchedItems.map((entry) => {
            const posterUrl = buildImageUrl(entry.posterPath, "w185");
            return (
              <StyledEntryCard key={entry.key}>
                <Link to={`/detail/${entry.mediaType}/${entry.mediaId}`}>
                  {posterUrl ? (
                    <StyledPoster src={posterUrl} alt={entry.title} />
                  ) : (
                    <StyledPosterFallback>
                      <Film size={24} />
                    </StyledPosterFallback>
                  )}
                </Link>

                <StyledEntryBody>
                  <StyledEntryTop>
                    <StyledTypePill $mediaType={entry.mediaType}>
                      {entry.mediaType === "movie"
                        ? labels.common.movie
                        : labels.common.tv}{" "}
                      {entry.releaseYear ? `· ${entry.releaseYear}` : ""}
                    </StyledTypePill>

                    <Link to={`/detail/${entry.mediaType}/${entry.mediaId}`}>
                      <StyledEntryTitle>{entry.title}</StyledEntryTitle>
                    </Link>

                    <StyledRatingLine>
                      {entry.rating !== null ? (
                        <span
                          style={{
                            color: colors.accentPrimary,
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "4px",
                          }}
                        >
                          <Star size={14} fill="currentColor" />
                          {formatPersonalRating(entry.rating)} / 10
                        </span>
                      ) : (
                        <span
                          style={{
                            color: colors.warningText,
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "4px",
                          }}
                        >
                          <Clock size={14} />
                          {labels.common.pendingRating}
                        </span>
                      )}
                    </StyledRatingLine>

                    {entry.comment && (
                      <StyledCommentPreview>
                        {entry.comment}
                      </StyledCommentPreview>
                    )}
                  </StyledEntryTop>

                  <StyledEntryActions>
                    <StyledSmallBtn
                      type="button"
                      $variant="primary"
                      onClick={() => onOpenRatingModal(entry)}
                    >
                      <Edit3 size={12} />
                      {entry.rating !== null
                        ? labels.collection.actions.editRating
                        : labels.collection.actions.rate}
                    </StyledSmallBtn>

                    <StyledSmallBtn
                      type="button"
                      $variant="danger"
                      onClick={() => onRemoveEntry(entry)}
                    >
                      <Trash2 size={12} />
                      {labels.collection.actions.remove}
                    </StyledSmallBtn>
                  </StyledEntryActions>
                </StyledEntryBody>
              </StyledEntryCard>
            );
          })}
        </StyledEntriesGrid>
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
    </StyledCollection>
  );
}

export { CollectionUI };
export type { ICollectionUIProps };
