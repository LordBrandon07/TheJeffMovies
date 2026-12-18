import { useCallback, useEffect, useState } from "react";

import type { MediaType } from "@enums/media";
import type { IMediaDetail, IMediaSummary } from "@ptypes/media.types";
import {
  getMediaDetail,
  getSimilarMedia,
  getTmdbErrorMessage,
  hasTmdbCredentials,
} from "@services/tmdb";

interface IDetailState {
  detail: IMediaDetail | null;
  similar: IMediaSummary[];
  isLoading: boolean;
  errorMessage: string | null;
  missingCredentials: boolean;
  retry: () => void;
}

function useMediaDetail(
  mediaType: MediaType | null,
  id: number | null,
): IDetailState {
  const [detail, setDetail] = useState<IMediaDetail | null>(null);
  const [similar, setSimilar] = useState<IMediaSummary[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);

  const missingCredentials = !hasTmdbCredentials();

  const retry = useCallback(() => {
    setReloadToken((prev) => prev + 1);
  }, []);

  useEffect(() => {
    if (!mediaType || !id || Number.isNaN(id) || missingCredentials) {
      return;
    }

    const validType = mediaType;
    const validId = id;
    const controller = new AbortController();
    let active = true;

    async function loadDetail() {
      setIsLoading(true);
      setErrorMessage(null);
      try {
        const [detailData, similarData] = await Promise.all([
          getMediaDetail(validType, validId, controller.signal),
          getSimilarMedia(validType, validId, controller.signal),
        ]);

        if (!active) {
          return;
        }
        setDetail(detailData);
        setSimilar(similarData.slice(0, 10));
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

    void loadDetail();

    return () => {
      active = false;
      controller.abort();
    };
  }, [mediaType, id, missingCredentials, reloadToken]);

  return {
    detail,
    similar,
    isLoading,
    errorMessage,
    missingCredentials,
    retry,
  };
}

export { useMediaDetail };
