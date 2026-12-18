import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { useCollection } from "@context/CollectionContext";
import { useProfile } from "@context/ProfileContext";
import type { MediaType } from "@enums/media";
import { useMediaDetail } from "@hooks/useMediaDetail";
import { toMediaSnapshot } from "@utils/mediaKey";

import { DetailUI } from "./interface";

function Detail() {
  const { mediaType, id } = useParams<{ mediaType: string; id: string }>();
  const navigate = useNavigate();
  const { activeProfile, openCreateModal } = useProfile();
  const { getEntry, markAsWatched, rateMedia, removeFromWatched } =
    useCollection();

  const [isRatingModalOpen, setIsRatingModalOpen] = useState(false);

  const validMediaType: MediaType | null =
    mediaType === "movie" || mediaType === "tv" ? mediaType : null;
  const numericId = id ? Number(id) : null;

  const {
    detail,
    similar,
    isLoading,
    errorMessage,
    missingCredentials,
    retry,
  } = useMediaDetail(validMediaType, numericId);

  const entry =
    validMediaType && numericId
      ? getEntry(validMediaType, numericId)
      : undefined;

  const handleMarkAsWatchedAndOpenRating = () => {
    if (!detail) return;
    markAsWatched(toMediaSnapshot(detail));
    setIsRatingModalOpen(true);
  };

  const handleSaveRating = (rating: number | null, comment: string) => {
    if (!detail) return;
    rateMedia({
      media: toMediaSnapshot(detail),
      rating,
      comment,
    });
  };

  const handleRemoveFromWatched = () => {
    if (!detail) return;
    removeFromWatched(detail.mediaType, detail.id);
  };

  return (
    <DetailUI
      detail={detail}
      similar={similar}
      isLoading={isLoading}
      errorMessage={errorMessage}
      missingCredentials={missingCredentials}
      hasActiveProfile={Boolean(activeProfile)}
      entry={entry}
      isRatingModalOpen={isRatingModalOpen}
      onBack={() => navigate(-1)}
      onRetry={retry}
      onCreateProfile={openCreateModal}
      onMarkAsWatchedAndOpenRating={handleMarkAsWatchedAndOpenRating}
      onOpenRatingModal={() => setIsRatingModalOpen(true)}
      onCloseRatingModal={() => setIsRatingModalOpen(false)}
      onSaveRating={handleSaveRating}
      onRemoveFromWatched={handleRemoveFromWatched}
    />
  );
}

export { Detail };
