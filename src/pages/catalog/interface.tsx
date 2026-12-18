import { Film } from "lucide-react";

import { MediaGrid, MediaGridSkeleton } from "@components/cards/MediaGrid";
import { ApiSetupBanner } from "@components/feedback/ApiSetupBanner";
import { EmptyState } from "@components/feedback/EmptyState";
import type {
  CatalogCategory,
  CatalogWatchFilter,
  MediaType,
} from "@enums/media";
import { labels } from "@i18n/labels";
import type { IMediaSummary } from "@ptypes/media.types";

import {
  StyledCatalog,
  StyledErrorBox,
  StyledHeader,
  StyledLoadMoreButton,
  StyledLoadMoreWrapper,
  StyledRetryBtn,
  StyledSubtitle,
  StyledTabButton,
  StyledTabGroup,
  StyledTitle,
  StyledToolbar,
} from "./styles";

interface ICatalogUIProps {
  mediaType: MediaType;
  title: string;
  subtitle: string;
  category: CatalogCategory;
  onCategoryChange: (category: CatalogCategory) => void;
  watchFilter: CatalogWatchFilter;
  onWatchFilterChange: (filter: CatalogWatchFilter) => void;
  items: IMediaSummary[];
  isLoading: boolean;
  isLoadingMore: boolean;
  hasMore: boolean;
  onLoadMore: () => void;
  errorMessage: string | null;
  missingCredentials: boolean;
  onRetry: () => void;
}

function CatalogUI({
  mediaType,
  title,
  subtitle,
  category,
  onCategoryChange,
  watchFilter,
  onWatchFilterChange,
  items,
  isLoading,
  isLoadingMore,
  hasMore,
  onLoadMore,
  errorMessage,
  missingCredentials,
  onRetry,
}: ICatalogUIProps) {
  return (
    <StyledCatalog>
      <StyledHeader>
        <StyledTitle>{title}</StyledTitle>
        <StyledSubtitle>{subtitle}</StyledSubtitle>
      </StyledHeader>

      <StyledToolbar>
        {mediaType === "movie" ? (
          <StyledTabGroup>
            <StyledTabButton
              type="button"
              $active={category === "popular"}
              onClick={() => onCategoryChange("popular")}
            >
              {labels.home.catalog.popularTab}
            </StyledTabButton>
            <StyledTabButton
              type="button"
              $active={category === "upcoming"}
              onClick={() => onCategoryChange("upcoming")}
            >
              {labels.home.catalog.upcomingTab}
            </StyledTabButton>
          </StyledTabGroup>
        ) : (
          <div />
        )}

        <StyledTabGroup>
          <StyledTabButton
            type="button"
            $active={watchFilter === "all"}
            onClick={() => onWatchFilterChange("all")}
          >
            {labels.home.catalog.filterAll}
          </StyledTabButton>
          <StyledTabButton
            type="button"
            $active={watchFilter === "unwatched"}
            onClick={() => onWatchFilterChange("unwatched")}
          >
            {labels.home.catalog.filterUnwatched}
          </StyledTabButton>
          <StyledTabButton
            type="button"
            $active={watchFilter === "watched"}
            onClick={() => onWatchFilterChange("watched")}
          >
            {labels.home.catalog.filterWatched}
          </StyledTabButton>
        </StyledTabGroup>
      </StyledToolbar>

      {missingCredentials && <ApiSetupBanner />}

      {!missingCredentials && errorMessage && (
        <StyledErrorBox>
          <span>{errorMessage}</span>
          <StyledRetryBtn type="button" onClick={onRetry}>
            {labels.common.retry}
          </StyledRetryBtn>
        </StyledErrorBox>
      )}

      {!missingCredentials && isLoading && <MediaGridSkeleton count={10} />}

      {!missingCredentials &&
        !isLoading &&
        !errorMessage &&
        items.length === 0 && (
          <EmptyState
            icon={<Film size={24} />}
            title={labels.home.searchEmptyTitle}
            description={labels.home.catalog.emptyFiltered}
          />
        )}

      {!missingCredentials && !isLoading && items.length > 0 && (
        <>
          <MediaGrid items={items} />
          {hasMore && (
            <StyledLoadMoreWrapper>
              <StyledLoadMoreButton
                type="button"
                disabled={isLoadingMore}
                onClick={onLoadMore}
              >
                {isLoadingMore ? labels.common.loading : labels.common.loadMore}
              </StyledLoadMoreButton>
            </StyledLoadMoreWrapper>
          )}
        </>
      )}
    </StyledCatalog>
  );
}

export { CatalogUI };
export type { ICatalogUIProps };
