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
  const { activeProfile } = useProfile();
  const {
    getEntry,
    getGlobalRating,
    getCommentsForMedia,
    isInWatchlist,
    toggleWatchlist,
    markAsWatched,
    rateMedia,
    deleteRating,
    removeFromWatched,
    addComment,
    updateComment,
    deleteComment,
  } = useCollection();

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

  const globalRating =
    validMediaType && numericId
      ? getGlobalRating(validMediaType, numericId)
      : { average: null, count: 0 };

  const comments =
    validMediaType && numericId
      ? getCommentsForMedia(validMediaType, numericId)
      : [];

  const inWatchlist =
    validMediaType && numericId
      ? isInWatchlist(validMediaType, numericId)
      : false;

  const handleToggleWatchlist = () => {
    if (!detail) return;
    void toggleWatchlist(toMediaSnapshot(detail));
  };

  const handleMarkAsWatchedAndOpenRating = () => {
    if (!detail) return;
    void markAsWatched(toMediaSnapshot(detail));
    setIsRatingModalOpen(true);
  };

  const handleSaveRating = (rating: number | null, comment: string) => {
    if (!detail) return;
    void rateMedia({
      media: toMediaSnapshot(detail),
      rating,
      comment,
    });
  };

  const handleDeleteRating = () => {
    if (!detail) return;
    void deleteRating(detail.mediaType, detail.id);
  };

  const handleRemoveFromWatched = () => {
    if (!detail) return;
    void removeFromWatched(detail.mediaType, detail.id);
  };

  const handleAddComment = (text: string) => {
    if (!detail) return;
    void addComment(toMediaSnapshot(detail), text);
  };

  return (
    <DetailUI
      detail={detail}
      similar={similar}
      isLoading={isLoading}
      errorMessage={errorMessage}
      missingCredentials={missingCredentials}
      hasActiveProfile={Boolean(activeProfile)}
      activeProfileId={activeProfile?.id ?? null}
      entry={entry}
      globalRating={globalRating}
      comments={comments}
      inWatchlist={inWatchlist}
      isRatingModalOpen={isRatingModalOpen}
      onBack={() => navigate(-1)}
      onRetry={retry}
      onCreateProfile={() => navigate("/profile")}
      onToggleWatchlist={handleToggleWatchlist}
      onMarkAsWatchedAndOpenRating={handleMarkAsWatchedAndOpenRating}
      onOpenRatingModal={() => setIsRatingModalOpen(true)}
      onCloseRatingModal={() => setIsRatingModalOpen(false)}
      onSaveRating={handleSaveRating}
      onDeleteRating={handleDeleteRating}
      onRemoveFromWatched={handleRemoveFromWatched}
      onAddComment={handleAddComment}
      onUpdateComment={(commentId, text) => void updateComment(commentId, text)}
      onDeleteComment={(commentId) => void deleteComment(commentId)}
    />
  );
}

export { Detail };
