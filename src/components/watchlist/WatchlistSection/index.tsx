import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Bookmark, Eye, Film, Star, Trash2 } from "lucide-react";

import { EmptyState } from "@components/feedback/EmptyState";
import { useCollection } from "@context/CollectionContext";
import type { MediaFilter, WatchlistSort } from "@enums/media";
import { labels } from "@i18n/labels";
import { buildImageUrl } from "@services/tmdb";
import { formatGlobalRating, formatShortDate } from "@utils/formatters";

import {
  StyledActionBtn,
  StyledActions,
  StyledBody,
  StyledCard,
  StyledCardTitle,
  StyledCounter,
  StyledFilterButton,
  StyledFilterGroup,
  StyledGenreChip,
  StyledGenresRow,
  StyledGrid,
  StyledHeader,
  StyledInfo,
  StyledMetaLine,
  StyledPosterBox,
  StyledPosterFallback,
  StyledPosterImg,
  StyledScoreBadge,
  StyledSection,
  StyledSortSelect,
  StyledTitle,
  StyledToolbar,
  StyledTypeBadge,
  StyledPosterBadges,
} from "./styles";

const FILTER_OPTIONS: { value: MediaFilter; label: string }[] = [
  { value: "all", label: labels.watchlist.filterAll },
  { value: "movie", label: labels.watchlist.filterMovies },
  { value: "tv", label: labels.watchlist.filterSeries },
];

function WatchlistSection() {
  const navigate = useNavigate();
  const {
    watchlistEntries,
    watchlistCount,
    getGlobalRating,
    markAsWatched,
    removeFromWatchlist,
  } = useCollection();

  const [filter, setFilter] = useState<MediaFilter>("all");
  const [sort, setSort] = useState<WatchlistSort>("recent");

  const visibleItems = useMemo(() => {
    const filtered =
      filter === "all"
        ? watchlistEntries
        : watchlistEntries.filter((item) => item.mediaType === filter);

    return filtered.slice().sort((a, b) => {
      if (sort === "oldest") {
        return a.addedAt.localeCompare(b.addedAt);
      }
      if (sort === "title") {
        return a.title.localeCompare(b.title, "es");
      }
      return b.addedAt.localeCompare(a.addedAt);
    });
  }, [watchlistEntries, filter, sort]);

  const countText =
    watchlistCount === 1
      ? `${watchlistCount} ${labels.watchlist.countSingle}`
      : `${watchlistCount} ${labels.watchlist.countPlural}`;

  return (
    <StyledSection id="ver-proximamente">
      <StyledHeader>
        <StyledTitle>
          <Bookmark size={22} />
          {labels.watchlist.title}
        </StyledTitle>
        <StyledCounter>— {countText}</StyledCounter>
      </StyledHeader>

      {watchlistCount > 0 && (
        <StyledToolbar>
          <StyledFilterGroup>
            {FILTER_OPTIONS.map((option) => (
              <StyledFilterButton
                key={option.value}
                type="button"
                $active={filter === option.value}
                onClick={() => setFilter(option.value)}
              >
                {option.label}
              </StyledFilterButton>
            ))}
          </StyledFilterGroup>

          <StyledSortSelect
            value={sort}
            onChange={(event) => setSort(event.target.value as WatchlistSort)}
            aria-label={labels.watchlist.sortLabel}
          >
            <option value="recent">{labels.watchlist.sortRecent}</option>
            <option value="oldest">{labels.watchlist.sortOldest}</option>
            <option value="title">{labels.watchlist.sortTitle}</option>
          </StyledSortSelect>
        </StyledToolbar>
      )}

      {watchlistCount === 0 ? (
        <EmptyState
          icon={<Bookmark size={24} />}
          title={labels.watchlist.emptyTitle}
          description={labels.watchlist.emptyDescription}
          actionLabel={labels.watchlist.discoverAction}
          onAction={() => navigate("/")}
        />
      ) : visibleItems.length === 0 ? (
        <EmptyState
          icon={<Bookmark size={24} />}
          title={labels.watchlist.emptyFilteredTitle}
          description={labels.watchlist.emptyFilteredDescription}
        />
      ) : (
        <StyledGrid>
          {visibleItems.map((item) => {
            const posterUrl = buildImageUrl(item.posterPath, "w342");
            const globalRating = getGlobalRating(item.mediaType, item.mediaId);
            const typeLabel =
              item.mediaType === "movie"
                ? labels.common.movie
                : labels.common.tv;

            return (
              <StyledCard key={item.key}>
                <Link to={`/detail/${item.mediaType}/${item.mediaId}`}>
                  <StyledPosterBox>
                    {posterUrl ? (
                      <StyledPosterImg
                        src={posterUrl}
                        alt={item.title}
                        loading="lazy"
                      />
                    ) : (
                      <StyledPosterFallback>
                        <Film size={28} />
                        <span>{labels.common.noPoster}</span>
                      </StyledPosterFallback>
                    )}

                    <StyledPosterBadges>
                      <StyledTypeBadge $mediaType={item.mediaType}>
                        {typeLabel}
                      </StyledTypeBadge>
                      {globalRating.average !== null &&
                      globalRating.count > 0 ? (
                        <StyledScoreBadge $hasScore>
                          <Star size={10} fill="currentColor" />
                          {formatGlobalRating(globalRating.average)}
                        </StyledScoreBadge>
                      ) : (
                        <StyledScoreBadge $hasScore={false}>
                          {labels.common.noRatingsYet}
                        </StyledScoreBadge>
                      )}
                    </StyledPosterBadges>
                  </StyledPosterBox>
                </Link>

                <StyledBody>
                  <StyledInfo>
                    <Link to={`/detail/${item.mediaType}/${item.mediaId}`}>
                      <StyledCardTitle>{item.title}</StyledCardTitle>
                    </Link>

                    <StyledMetaLine>
                      {item.releaseYear || labels.common.unknownYear} ·{" "}
                      {labels.watchlist.addedOn} {formatShortDate(item.addedAt)}
                    </StyledMetaLine>

                    {item.genres && item.genres.length > 0 && (
                      <StyledGenresRow>
                        {item.genres.slice(0, 3).map((genre) => (
                          <StyledGenreChip key={genre}>{genre}</StyledGenreChip>
                        ))}
                      </StyledGenresRow>
                    )}
                  </StyledInfo>

                  <StyledActions>
                    <StyledActionBtn
                      type="button"
                      $variant="primary"
                      onClick={() => void markAsWatched(item)}
                    >
                      <Eye size={13} />
                      {labels.watchlist.actionWatched}
                    </StyledActionBtn>
                    <StyledActionBtn
                      type="button"
                      $variant="danger"
                      onClick={() =>
                        void removeFromWatchlist(item.mediaType, item.mediaId)
                      }
                    >
                      <Trash2 size={13} />
                      {labels.watchlist.actionRemove}
                    </StyledActionBtn>
                  </StyledActions>
                </StyledBody>
              </StyledCard>
            );
          })}
        </StyledGrid>
      )}
    </StyledSection>
  );
}

export { WatchlistSection };
