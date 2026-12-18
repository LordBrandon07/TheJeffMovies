import { useEffect, useState } from "react";

import type { MediaFilter } from "@enums/media";
import type { IMediaSummary } from "@ptypes/media.types";
import {
  getTmdbErrorMessage,
  hasTmdbCredentials,
  searchMedia,
} from "@services/tmdb";

import { useDebounce } from "./useDebounce";

interface ISearchState {
  results: IMediaSummary[];
  isLoading: boolean;
  errorMessage: string | null;
  hasSearched: boolean;
}

function useMediaSearch(query: string, filter: MediaFilter): ISearchState {
  const debouncedQuery = useDebounce(query.trim(), 400);
  const [results, setResults] = useState<IMediaSummary[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const credentialsMissing = !hasTmdbCredentials();
  const isQueryEmpty = !debouncedQuery;

  useEffect(() => {
    if (isQueryEmpty || credentialsMissing) {
      return;
    }

    const controller = new AbortController();
    let active = true;

    async function runSearch() {
      setIsLoading(true);
      setErrorMessage(null);
      try {
        const response = await searchMedia(
          debouncedQuery,
          filter,
          1,
          controller.signal,
        );
        if (!active) {
          return;
        }
        setResults(response.results);
        setHasSearched(true);
      } catch (error) {
        if (
          !active ||
          (error instanceof DOMException && error.name === "AbortError")
        ) {
          return;
        }
        setErrorMessage(getTmdbErrorMessage(error));
        setHasSearched(true);
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    void runSearch();

    return () => {
      active = false;
      controller.abort();
    };
  }, [debouncedQuery, filter, isQueryEmpty, credentialsMissing]);

  return {
    results: isQueryEmpty || credentialsMissing ? [] : results,
    isLoading: isQueryEmpty || credentialsMissing ? false : isLoading,
    errorMessage: isQueryEmpty || credentialsMissing ? null : errorMessage,
    hasSearched: isQueryEmpty ? false : credentialsMissing ? true : hasSearched,
  };
}

export { useMediaSearch };
