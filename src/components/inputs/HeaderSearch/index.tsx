import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Film, Search, Star, X } from "lucide-react";

import { useCollection } from "@context/CollectionContext";
import type { MediaFilter } from "@enums/media";
import { useMediaSearch } from "@hooks/useMediaSearch";
import { labels } from "@i18n/labels";
import { buildImageUrl } from "@services/tmdb";
import { formatGlobalRating } from "@utils/formatters";

import {
  StyledClearButton,
  StyledDropdown,
  StyledFilterChip,
  StyledFilterRow,
  StyledInput,
  StyledInputBox,
  StyledMetaRow,
  StyledResultInfo,
  StyledResultItem,
  StyledScoreTag,
  StyledSearchIcon,
  StyledStatusText,
  StyledThumb,
  StyledThumbFallback,
  StyledTypeTag,
  StyledWrapper,
} from "./styles";

interface IHeaderSearchProps {
  autoFocus?: boolean;
  onNavigate?: () => void;
}

const FILTER_OPTIONS: { value: MediaFilter; label: string }[] = [
  { value: "all", label: labels.common.allFilter },
  { value: "movie", label: labels.common.movies },
  { value: "tv", label: labels.common.series },
];

function HeaderSearch({ autoFocus = false, onNavigate }: IHeaderSearchProps) {
  const navigate = useNavigate();
  const { getGlobalRating } = useCollection();
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<MediaFilter>("all");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const { results, isLoading, errorMessage, hasSearched } = useMediaSearch(
    query,
    filter,
  );
  const visibleResults = results.slice(0, 7);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSelectItem = (mediaType: "movie" | "tv", id: number) => {
    setIsOpen(false);
    setQuery("");
    setActiveIndex(-1);
    onNavigate?.();
    navigate(`/detail/${mediaType}/${id}`);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      setIsOpen(false);
      return;
    }
    if (!isOpen || visibleResults.length === 0) {
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) =>
        prev < visibleResults.length - 1 ? prev + 1 : 0,
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) =>
        prev > 0 ? prev - 1 : visibleResults.length - 1,
      );
    } else if (event.key === "Enter" && activeIndex >= 0) {
      event.preventDefault();
      const target = visibleResults[activeIndex];
      if (target) {
        handleSelectItem(target.mediaType, target.id);
      }
    }
  };

  const showDropdown = isOpen && query.trim().length > 0;

  return (
    <StyledWrapper ref={containerRef}>
      <StyledInputBox>
        <StyledSearchIcon>
          <Search size={16} />
        </StyledSearchIcon>
        <StyledInput
          type="search"
          autoFocus={autoFocus}
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(event) => {
            setQuery(event.target.value);
            setIsOpen(true);
            setActiveIndex(-1);
          }}
          onKeyDown={handleKeyDown}
          placeholder={labels.navigation.searchPlaceholder}
          aria-label={labels.navigation.searchPlaceholder}
        />
        {query && (
          <StyledClearButton
            type="button"
            onClick={() => {
              setQuery("");
              setActiveIndex(-1);
            }}
            aria-label={labels.home.clearSearch}
          >
            <X size={13} />
          </StyledClearButton>
        )}
      </StyledInputBox>

      {showDropdown && (
        <StyledDropdown role="listbox">
          <StyledFilterRow>
            {FILTER_OPTIONS.map((option) => (
              <StyledFilterChip
                key={option.value}
                type="button"
                $active={filter === option.value}
                onClick={() => {
                  setFilter(option.value);
                  setActiveIndex(-1);
                }}
              >
                {option.label}
              </StyledFilterChip>
            ))}
          </StyledFilterRow>

          {isLoading && (
            <StyledStatusText>{labels.common.loading}</StyledStatusText>
          )}

          {!isLoading && errorMessage && (
            <StyledStatusText>{errorMessage}</StyledStatusText>
          )}

          {!isLoading &&
            !errorMessage &&
            hasSearched &&
            visibleResults.length === 0 && (
              <StyledStatusText>
                {labels.home.searchEmptyTitle}
              </StyledStatusText>
            )}

          {!isLoading &&
            !errorMessage &&
            visibleResults.map((item, idx) => {
              const posterUrl = buildImageUrl(item.posterPath, "w185");
              const globalRating = getGlobalRating(item.mediaType, item.id);
              return (
                <StyledResultItem
                  key={`${item.mediaType}-${item.id}`}
                  type="button"
                  role="option"
                  aria-selected={idx === activeIndex}
                  $highlighted={idx === activeIndex}
                  onClick={() => handleSelectItem(item.mediaType, item.id)}
                >
                  {posterUrl ? (
                    <StyledThumb src={posterUrl} alt={item.title} />
                  ) : (
                    <StyledThumbFallback>
                      <Film size={16} />
                    </StyledThumbFallback>
                  )}
                  <StyledResultInfo>
                    <strong>{item.title}</strong>
                    <StyledMetaRow>
                      <StyledTypeTag $mediaType={item.mediaType}>
                        {item.mediaType === "movie"
                          ? labels.common.movie
                          : labels.common.tv}
                      </StyledTypeTag>
                      <span>
                        {item.releaseYear || labels.common.unknownYear}
                      </span>
                      {globalRating.average !== null &&
                        globalRating.count > 0 && (
                          <StyledScoreTag>
                            <Star size={10} fill="currentColor" />
                            {formatGlobalRating(globalRating.average)}
                          </StyledScoreTag>
                        )}
                    </StyledMetaRow>
                  </StyledResultInfo>
                </StyledResultItem>
              );
            })}
        </StyledDropdown>
      )}
    </StyledWrapper>
  );
}

export { HeaderSearch };
export type { IHeaderSearchProps };
