import { useEffect, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

import { avatarPresets } from "@config/avatars";
import { labels } from "@i18n/labels";
import type { IProfile, IProfileInput } from "@ptypes/profile.types";

import {
  StyledAvatarCircle,
  StyledAvatarGrid,
  StyledAvatarOption,
  StyledBackdrop,
  StyledCancelButton,
  StyledCloseButton,
  StyledDialog,
  StyledErrorText,
  StyledField,
  StyledFooter,
  StyledHeader,
  StyledInput,
  StyledLabel,
  StyledSubmitButton,
  StyledTitle,
} from "./styles";

interface IProfileFormModalProps {
  isOpen: boolean;
  editingProfile?: IProfile | null;
  onClose: () => void;
  onSubmit: (input: IProfileInput) => void;
}

interface IProfileFormDialogProps {
  editingProfile?: IProfile | null;
  onClose: () => void;
  onSubmit: (input: IProfileInput) => void;
}

function ProfileFormDialog({
  editingProfile,
  onClose,
  onSubmit,
}: IProfileFormDialogProps) {
  const [name, setName] = useState(editingProfile?.name ?? "");
  const [avatarId, setAvatarId] = useState(
    editingProfile?.avatarId ?? avatarPresets[0].id,
  );
  const [error, setError] = useState<string | null>(null);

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

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError(labels.profiles.modal.nameRequired);
      return;
    }
    if (trimmed.length > 30) {
      setError(labels.profiles.modal.nameTooLong);
      return;
    }
    onSubmit({ name: trimmed, avatarId });
    onClose();
  };

  const modalRoot = document.getElementById("modals") ?? document.body;

  return createPortal(
    <StyledBackdrop onClick={onClose}>
      <StyledDialog
        onSubmit={handleSubmit}
        role="dialog"
        aria-modal="true"
        aria-labelledby="profile-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <StyledHeader>
          <StyledTitle id="profile-modal-title">
            {editingProfile
              ? labels.profiles.modal.editTitle
              : labels.profiles.modal.createTitle}
          </StyledTitle>
          <StyledCloseButton
            type="button"
            onClick={onClose}
            aria-label={labels.common.close}
          >
            <X size={18} />
          </StyledCloseButton>
        </StyledHeader>

        <StyledField>
          <StyledLabel htmlFor="profile-name">
            {labels.profiles.modal.nameLabel}
          </StyledLabel>
          <StyledInput
            id="profile-name"
            type="text"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              if (error) setError(null);
            }}
            placeholder={labels.profiles.modal.namePlaceholder}
            maxLength={35}
            autoFocus
          />
          {error && <StyledErrorText>{error}</StyledErrorText>}
        </StyledField>

        <StyledField>
          <StyledLabel>{labels.profiles.modal.avatarLabel}</StyledLabel>
          <StyledAvatarGrid>
            {avatarPresets.map((preset) => (
              <StyledAvatarOption
                key={preset.id}
                type="button"
                $selected={avatarId === preset.id}
                onClick={() => setAvatarId(preset.id)}
              >
                <StyledAvatarCircle $gradient={preset.gradient}>
                  {preset.emoji}
                </StyledAvatarCircle>
                <span>{preset.label}</span>
              </StyledAvatarOption>
            ))}
          </StyledAvatarGrid>
        </StyledField>

        <StyledFooter>
          <StyledCancelButton type="button" onClick={onClose}>
            {labels.common.cancel}
          </StyledCancelButton>
          <StyledSubmitButton type="submit">
            {editingProfile
              ? labels.profiles.modal.saveAction
              : labels.profiles.modal.createAction}
          </StyledSubmitButton>
        </StyledFooter>
      </StyledDialog>
    </StyledBackdrop>,
    modalRoot,
  );
}

function ProfileFormModal({
  isOpen,
  editingProfile,
  onClose,
  onSubmit,
}: IProfileFormModalProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <ProfileFormDialog
      key={editingProfile?.id ?? "new"}
      editingProfile={editingProfile}
      onClose={onClose}
      onSubmit={onSubmit}
    />
  );
}

export { ProfileFormModal };
export type { IProfileFormModalProps };
