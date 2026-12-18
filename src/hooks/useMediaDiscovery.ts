import { useCallback, useEffect, useState } from "react";

import type { IMediaSummary } from "@ptypes/media.types";
import {
  getPopularMovies,
  getPopularSeries,
  getRecommendedDiscovery,
  getTmdbErrorMessage,
  getTrendingAll,
  getUpcomingMovies,
  hasTmdbCredentials,
} from "@services/tmdb";

interface IDiscoveryState {
  trending: IMediaSummary[];
  popularMovies: IMediaSummary[];
  popularSeries: IMediaSummary[];
  upcomingMovies: IMediaSummary[];
  recommendations: IMediaSummary[];
  isLoading: boolean;
  errorMessage: string | null;
  missingCredentials: boolean;
  retry: () => void;
}

function useMediaDiscovery(): IDiscoveryState {
  const [trending, setTrending] = useState<IMediaSummary[]>([]);
  const [popularMovies, setPopularMovies] = useState<IMediaSummary[]>([]);
  const [popularSeries, setPopularSeries] = useState<IMediaSummary[]>([]);
  const [upcomingMovies, setUpcomingMovies] = useState<IMediaSummary[]>([]);
  const [recommendations, setRecommendations] = useState<IMediaSummary[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);

  const missingCredentials = !hasTmdbCredentials();

  const retry = useCallback(() => {
    setReloadToken((prev) => prev + 1);
  }, []);

  useEffect(() => {
    if (missingCredentials) {
      return;
    }

    const controller = new AbortController();
    let active = true;

    async function loadDiscovery() {
      setIsLoading(true);
      setErrorMessage(null);
      try {
        const [
          trendingData,
          moviesRes,
          seriesRes,
          upcomingRes,
          recommendationsData,
        ] = await Promise.all([
          getTrendingAll("week", controller.signal),
          getPopularMovies(1, controller.signal),
          getPopularSeries(1, controller.signal),
          getUpcomingMovies(1, controller.signal),
          getRecommendedDiscovery(controller.signal),
        ]);

        if (!active) {
          return;
        }

        setTrending(trendingData.slice(0, 10));
        setPopularMovies(moviesRes.results.slice(0, 10));
        setPopularSeries(seriesRes.results.slice(0, 10));
        setUpcomingMovies(upcomingRes.results.slice(0, 10));
        setRecommendations(recommendationsData.slice(0, 10));
      } catch (error) {
        if (
          !active ||
          (error instanceof DOMException && error.name === "AbortError")
        ) {
          return;
        }
        setErrorMessage(getTmdbErrorMessage(error));
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    void loadDiscovery();

    return () => {
      active = false;
      controller.abort();
    };
  }, [missingCredentials, reloadToken]);

  return {
    trending,
    popularMovies,
    popularSeries,
    upcomingMovies,
    recommendations,
    isLoading,
    errorMessage,
    missingCredentials,
    retry,
  };
}

export { useMediaDiscovery };
