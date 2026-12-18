import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Film, X } from "lucide-react";

import { labels } from "@i18n/labels";
import type { IMediaSnapshot, IUserMediaEntry } from "@ptypes/collection.types";
import { buildImageUrl } from "@services/tmdb";
import { formatPersonalRating, getRatingTone } from "@utils/formatters";
import { parseDecimalRating } from "@utils/validation";

import {
  StyledActions,
  StyledBackdrop,
  StyledCloseButton,
  StyledDangerButton,
  StyledDecimalRow,
  StyledDialog,
  StyledErrorText,
  StyledFieldGroup,
  StyledHeader,
  StyledLabel,
  StyledMediaPreview,
  StyledMediaTitle,
  StyledPrimaryButton,
  StyledScoreButton,
  StyledScoreGrid,
  StyledScoreInput,
  StyledSecondaryButton,
  StyledSecondaryRow,
  StyledSlider,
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
  onDeleteRating?: () => void;
  onRemove?: () => void;
}

interface IRatingModalDialogProps {
  media: IMediaSnapshot;
  existingEntry?: IUserMediaEntry;
  onClose: () => void;
  onSave: (rating: number | null, comment: string) => void;
  onDeleteRating?: () => void;
  onRemove?: () => void;
}

const SCORES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;

function RatingModalDialog({
  media,
  existingEntry,
  onClose,
  onSave,
  onDeleteRating,
  onRemove,
}: IRatingModalDialogProps) {
  const initialRating = existingEntry?.rating ?? null;
  const [scoreText, setScoreText] = useState<string>(
    initialRating !== null ? formatPersonalRating(initialRating) : "",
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

  const parsed = parseDecimalRating(scoreText);
  const selectedScore = parsed.valid ? parsed.value : null;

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
          <StyledLabel htmlFor="rating-decimal-input">
            {labels.detail.ratingModal.scoreLabel}
          </StyledLabel>
          <StyledDecimalRow>
            <StyledScoreInput
              id="rating-decimal-input"
              type="text"
              inputMode="decimal"
              value={scoreText}
              onChange={(event) => setScoreText(event.target.value)}
              placeholder={labels.detail.ratingModal.scoreInputPlaceholder}
            />
            <StyledSlider
              type="range"
              min="1"
              max="10"
              step="0.05"
              value={selectedScore ?? 5}
              onChange={(event) => {
                const value = Number(event.target.value);
                setScoreText(formatPersonalRating(value));
              }}
              aria-label={labels.detail.ratingModal.scoreLabel}
            />
          </StyledDecimalRow>
          {!parsed.valid && parsed.error && (
            <StyledErrorText>{parsed.error}</StyledErrorText>
          )}
        </StyledFieldGroup>

        <StyledFieldGroup>
          <StyledLabel>
            {labels.detail.ratingModal.quickSelectLabel}
          </StyledLabel>
          <StyledScoreGrid>
            {SCORES.map((score) => (
              <StyledScoreButton
                key={score}
                type="button"
                $selected={
                  selectedScore !== null &&
                  Math.abs(selectedScore - score) < 1e-6
                }
                $tone={getRatingTone(score)}
                onClick={() => setScoreText(String(score))}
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
            maxLength={1000}
          />
        </StyledFieldGroup>

        <StyledActions>
          <StyledPrimaryButton
            type="button"
            disabled={!parsed.valid || selectedScore === null}
            onClick={() => {
              if (parsed.valid && selectedScore !== null) {
                onSave(selectedScore, comment);
                onClose();
              }
            }}
          >
            {labels.detail.ratingModal.saveRating}
            {selectedScore !== null
              ? ` (${formatPersonalRating(selectedScore)}/10)`
              : ""}
          </StyledPrimaryButton>

          <StyledSecondaryRow>
            {isEditing && onDeleteRating ? (
              <StyledSecondaryButton
                type="button"
                onClick={() => {
                  onDeleteRating();
                  onClose();
                }}
              >
                {labels.detail.ratingModal.deleteRating}
              </StyledSecondaryButton>
            ) : (
              <StyledSecondaryButton
                type="button"
                onClick={() => {
                  onSave(null, comment);
                  onClose();
                }}
              >
                {labels.detail.ratingModal.savePending}
              </StyledSecondaryButton>
            )}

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
  onDeleteRating,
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
      onDeleteRating={onDeleteRating}
      onRemove={onRemove}
    />
  );
}

export { RatingModal };
export type { IRatingModalProps };
