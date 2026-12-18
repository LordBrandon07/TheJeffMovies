import { Search, SearchX, X } from "lucide-react";

import { MediaGrid, MediaGridSkeleton } from "@components/cards/MediaGrid";
import { EmptyState } from "@components/feedback/EmptyState";
import type { MediaFilter } from "@enums/media";
import { useMediaSearch } from "@hooks/useMediaSearch";
import { labels } from "@i18n/labels";

import {
  StyledClearButton,
  StyledControlsRow,
  StyledErrorBox,
  StyledFilterGroup,
  StyledFilterPill,
  StyledInput,
  StyledInputWrapper,
  StyledResultsCount,
  StyledResultsHeader,
  StyledResultsPanel,
  StyledResultsTitle,
  StyledSearchContainer,
  StyledSearchIcon,
} from "./styles";

interface ISearchBarProps {
  query: string;
  filter: MediaFilter;
  onQueryChange: (value: string) => void;
  onFilterChange: (filter: MediaFilter) => void;
}

const FILTER_OPTIONS: { value: MediaFilter; label: string }[] = [
  { value: "all", label: labels.common.allFilter },
  { value: "movie", label: labels.common.movies },
  { value: "tv", label: labels.common.series },
];

function SearchBar({
  query,
  filter,
  onQueryChange,
  onFilterChange,
}: ISearchBarProps) {
  const { results, isLoading, errorMessage, hasSearched } = useMediaSearch(
    query,
    filter,
  );
  const showResultsPanel = query.trim().length > 0;

  return (
    <StyledSearchContainer>
      <StyledControlsRow>
        <StyledInputWrapper>
          <StyledSearchIcon>
            <Search size={18} />
          </StyledSearchIcon>
          <StyledInput
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder={labels.home.searchPlaceholder}
            aria-label={labels.home.searchPlaceholder}
          />
          {query && (
            <StyledClearButton
              type="button"
              onClick={() => onQueryChange("")}
              aria-label={labels.home.clearSearch}
              title={labels.home.clearSearch}
            >
              <X size={15} />
            </StyledClearButton>
          )}
        </StyledInputWrapper>

        <StyledFilterGroup role="group" aria-label={labels.common.allFilter}>
          {FILTER_OPTIONS.map((option) => (
            <StyledFilterPill
              key={option.value}
              type="button"
              $active={filter === option.value}
              onClick={() => onFilterChange(option.value)}
            >
              {option.label}
            </StyledFilterPill>
          ))}
        </StyledFilterGroup>
      </StyledControlsRow>

      {showResultsPanel && (
        <StyledResultsPanel>
          <StyledResultsHeader>
            <StyledResultsTitle>
              {labels.home.searchResultsTitle}
            </StyledResultsTitle>
            {!isLoading && !errorMessage && (
              <StyledResultsCount>
                {results.length} resultado{results.length === 1 ? "" : "s"}
              </StyledResultsCount>
            )}
          </StyledResultsHeader>

          {isLoading && <MediaGridSkeleton count={5} />}

          {!isLoading && errorMessage && (
            <StyledErrorBox>{errorMessage}</StyledErrorBox>
          )}

          {!isLoading &&
            !errorMessage &&
            hasSearched &&
            results.length === 0 && (
              <EmptyState
                icon={<SearchX size={24} />}
                title={labels.home.searchEmptyTitle}
                description={labels.home.searchEmptyDescription}
              />
            )}

          {!isLoading && !errorMessage && results.length > 0 && (
            <MediaGrid items={results.slice(0, 15)} />
          )}
        </StyledResultsPanel>
      )}
    </StyledSearchContainer>
  );
}

export { SearchBar };
export type { ISearchBarProps };
