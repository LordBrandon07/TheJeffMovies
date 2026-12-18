import { useCallback, useEffect, useMemo, useState } from "react";

import { useCollection } from "@context/CollectionContext";
import type {
  CatalogCategory,
  CatalogWatchFilter,
  MediaType,
} from "@enums/media";
import { labels } from "@i18n/labels";
import type { IMediaSummary } from "@ptypes/media.types";
import {
  getPopularMovies,
  getPopularSeries,
  getTmdbErrorMessage,
  getUpcomingMovies,
  hasTmdbCredentials,
} from "@services/tmdb";

import { CatalogUI } from "./interface";

interface ICatalogPageProps {
  mediaType: MediaType;
}

function CatalogPage({ mediaType }: ICatalogPageProps) {
  const { getEntry, watchedMovies, watchedSeries } = useCollection();
  const [category, setCategory] = useState<CatalogCategory>("popular");
  const [watchFilter, setWatchFilter] = useState<CatalogWatchFilter>("all");
  const [items, setItems] = useState<IMediaSummary[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);

  const missingCredentials = !hasTmdbCredentials();

  useEffect(() => {
    if (missingCredentials || watchFilter === "watched") {
      return;
    }

    const controller = new AbortController();
    let active = true;

    async function loadFirstPage() {
      setIsLoading(true);
      setErrorMessage(null);
      try {
        const res =
          mediaType === "movie"
            ? category === "upcoming"
              ? await getUpcomingMovies(1, controller.signal)
              : await getPopularMovies(1, controller.signal)
            : await getPopularSeries(1, controller.signal);

        if (!active) return;
        setItems(res.results);
        setPage(res.page);
        setTotalPages(res.totalPages);
      } catch (error) {
        if (
          !active ||
          (error instanceof DOMException && error.name === "AbortError")
        ) {
          return;
        }
        setErrorMessage(getTmdbErrorMessage(error));
      } finally {
        if (active) setIsLoading(false);
      }
    }

    void loadFirstPage();

    return () => {
      active = false;
      controller.abort();
    };
  }, [mediaType, category, watchFilter, missingCredentials, reloadToken]);

  const handleLoadMore = useCallback(async () => {
    if (isLoadingMore || page >= totalPages || watchFilter === "watched")
      return;
    setIsLoadingMore(true);
    try {
      const nextPage = page + 1;
      const res =
        mediaType === "movie"
          ? category === "upcoming"
            ? await getUpcomingMovies(nextPage)
            : await getPopularMovies(nextPage)
          : await getPopularSeries(nextPage);

      setItems((prev) => {
        const existingIds = new Set(prev.map((item) => item.id));
        const uniqueNext = res.results.filter(
          (item) => !existingIds.has(item.id),
        );
        return [...prev, ...uniqueNext];
      });
      setPage(res.page);
      setTotalPages(res.totalPages);
    } catch (error) {
      setErrorMessage(getTmdbErrorMessage(error));
    } finally {
      setIsLoadingMore(false);
    }
  }, [isLoadingMore, page, totalPages, mediaType, category, watchFilter]);

  const watchedSummaries = useMemo<IMediaSummary[]>(() => {
    const source = mediaType === "movie" ? watchedMovies : watchedSeries;
    return source.map((entry) => ({
      id: entry.mediaId,
      mediaType: entry.mediaType,
      title: entry.title,
      originalTitle: entry.originalTitle,
      overview: entry.overview,
      posterPath: entry.posterPath,
      backdropPath: null,
      releaseDate: entry.releaseDate,
      releaseYear: entry.releaseYear,
      genreIds: [],
      originalLanguage: entry.originalLanguage,
    }));
  }, [mediaType, watchedMovies, watchedSeries]);

  const filteredItems = useMemo(() => {
    if (watchFilter === "watched") {
      return watchedSummaries;
    }
    if (watchFilter === "all") {
      return items;
    }
    return items.filter((item) => !getEntry(item.mediaType, item.id)?.watched);
  }, [items, watchFilter, watchedSummaries, getEntry]);

  const title =
    mediaType === "movie"
      ? labels.home.catalog.moviesTitle
      : labels.home.catalog.seriesTitle;
  const subtitle =
    mediaType === "movie"
      ? labels.home.catalog.moviesSubtitle
      : labels.home.catalog.seriesSubtitle;

  return (
    <CatalogUI
      mediaType={mediaType}
      title={title}
      subtitle={subtitle}
      category={category}
      onCategoryChange={setCategory}
      watchFilter={watchFilter}
      onWatchFilterChange={setWatchFilter}
      items={filteredItems}
      isLoading={watchFilter === "watched" ? false : isLoading}
      isLoadingMore={isLoadingMore}
      hasMore={watchFilter === "watched" ? false : page < totalPages}
      onLoadMore={() => void handleLoadMore()}
      errorMessage={watchFilter === "watched" ? null : errorMessage}
      missingCredentials={
        watchFilter === "watched" ? false : missingCredentials
      }
      onRetry={() => setReloadToken((prev) => prev + 1)}
    />
  );
}

export { CatalogPage };
