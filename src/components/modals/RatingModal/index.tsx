import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Film, X } from "lucide-react";

import { labels } from "@i18n/labels";
import type { IMediaSnapshot, IUserMediaEntry } from "@ptypes/collection.types";
import { buildImageUrl } from "@services/tmdb";
import { getRatingTone } from "@utils/formatters";

import {
  StyledActions,
  StyledBackdrop,
  StyledCloseButton,
  StyledDangerButton,
  StyledDialog,
  StyledFieldGroup,
  StyledHeader,
  StyledLabel,
  StyledMediaPreview,
  StyledMediaTitle,
  StyledPrimaryButton,
  StyledScoreButton,
  StyledScoreGrid,
  StyledSecondaryButton,
  StyledSecondaryRow,
  StyledSubtitle,
  StyledTextarea,
  StyledThumb,
  StyledThumbFallback,
  StyledTitle,
} from "./styles";

interface IRatingModalProps {
  isOpen: boolean;
  media: IMediaSnapshot | null;
  existingEntry?: IUserMediaEntry;
  onClose: () => void;
  onSave: (rating: number | null, comment: string) => void;
  onRemove?: () => void;
}

interface IRatingModalDialogProps {
  media: IMediaSnapshot;
  existingEntry?: IUserMediaEntry;
  onClose: () => void;
  onSave: (rating: number | null, comment: string) => void;
  onRemove?: () => void;
}

const SCORES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;

function RatingModalDialog({
  media,
  existingEntry,
  onClose,
  onSave,
  onRemove,
}: IRatingModalDialogProps) {
  const [selectedScore, setSelectedScore] = useState<number | null>(
    existingEntry?.rating ?? null,
  );
  const [comment, setComment] = useState<string>(existingEntry?.comment ?? "");

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const posterUrl = buildImageUrl(media.posterPath, "w185");
  const isEditing = existingEntry?.rating !== null && Boolean(existingEntry);
  const modalRoot = document.getElementById("modals") ?? document.body;

  return createPortal(
    <StyledBackdrop onClick={onClose}>
      <StyledDialog
        role="dialog"
        aria-modal="true"
        aria-labelledby="rating-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <StyledHeader>
          <StyledMediaPreview>
            {posterUrl ? (
              <StyledThumb src={posterUrl} alt={media.title} />
            ) : (
              <StyledThumbFallback>
                <Film size={20} />
              </StyledThumbFallback>
            )}
            <div>
              <StyledTitle id="rating-modal-title">
                {isEditing
                  ? labels.detail.ratingModal.titleEdit
                  : labels.detail.ratingModal.titleRate}
              </StyledTitle>
              <StyledMediaTitle>{media.title}</StyledMediaTitle>
            </div>
          </StyledMediaPreview>

          <StyledCloseButton
            type="button"
            onClick={onClose}
            aria-label={labels.common.close}
          >
            <X size={18} />
          </StyledCloseButton>
        </StyledHeader>

        <StyledSubtitle>{labels.detail.ratingModal.subtitle}</StyledSubtitle>

        <StyledFieldGroup>
          <StyledLabel>{labels.detail.ratingModal.scoreLabel}</StyledLabel>
          <StyledScoreGrid>
            {SCORES.map((score) => (
              <StyledScoreButton
                key={score}
                type="button"
                $selected={selectedScore === score}
                $tone={getRatingTone(score)}
                onClick={() =>
                  setSelectedScore((prev) => (prev === score ? null : score))
                }
              >
                {score}
              </StyledScoreButton>
            ))}
          </StyledScoreGrid>
        </StyledFieldGroup>

        <StyledFieldGroup>
          <StyledLabel htmlFor="rating-comment">
            {labels.detail.ratingModal.commentLabel}
          </StyledLabel>
          <StyledTextarea
            id="rating-comment"
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            placeholder={labels.detail.ratingModal.commentPlaceholder}
            maxLength={500}
          />
        </StyledFieldGroup>

        <StyledActions>
          <StyledPrimaryButton
            type="button"
            disabled={selectedScore === null}
            onClick={() => {
              if (selectedScore !== null) {
                onSave(selectedScore, comment);
                onClose();
              }
            }}
          >
            {labels.detail.ratingModal.saveRating}
            {selectedScore !== null ? ` (${selectedScore}/10)` : ""}
          </StyledPrimaryButton>

          <StyledSecondaryRow>
            <StyledSecondaryButton
              type="button"
              onClick={() => {
                onSave(null, comment);
                onClose();
              }}
            >
              {labels.detail.ratingModal.savePending}
            </StyledSecondaryButton>

            {existingEntry?.watched && onRemove && (
              <StyledDangerButton
                type="button"
                onClick={() => {
                  onRemove();
                  onClose();
                }}
              >
                {labels.detail.ratingModal.removeWatched}
              </StyledDangerButton>
            )}

            <StyledSecondaryButton type="button" onClick={onClose}>
              {labels.common.cancel}
            </StyledSecondaryButton>
          </StyledSecondaryRow>
        </StyledActions>
      </StyledDialog>
    </StyledBackdrop>,
    modalRoot,
  );
}

function RatingModal({
  isOpen,
  media,
  existingEntry,
  onClose,
  onSave,
  onRemove,
}: IRatingModalProps) {
  if (!isOpen || !media) {
    return null;
  }

  return (
    <RatingModalDialog
      key={`${media.mediaType}-${media.mediaId}-${existingEntry?.updatedAt ?? "new"}`}
      media={media}
      existingEntry={existingEntry}
      onClose={onClose}
      onSave={onSave}
      onRemove={onRemove}
    />
  );
}

export { RatingModal };
export type { IRatingModalProps };
