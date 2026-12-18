import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { Upload, X } from "lucide-react";

import { ProfileAvatar } from "@components/feedback/ProfileAvatar";
import { avatarPresets } from "@config/avatars";
import { labels } from "@i18n/labels";
import type {
  AvatarType,
  IProfile,
  IProfileInput,
} from "@ptypes/profile.types";
import { processProfileImage } from "@utils/imageUpload";

import {
  StyledAvatarGrid,
  StyledAvatarOption,
  StyledAvatarThumb,
  StyledBackdrop,
  StyledCancelButton,
  StyledCloseButton,
  StyledDialog,
  StyledErrorText,
  StyledField,
  StyledFooter,
  StyledHeader,
  StyledHint,
  StyledInput,
  StyledLabel,
  StyledPreviewRow,
  StyledResetPresetBtn,
  StyledSubmitButton,
  StyledTitle,
  StyledUploadButton,
  StyledUploadButtons,
  StyledUploadControls,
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
  const [avatarType, setAvatarType] = useState<AvatarType>(
    editingProfile?.avatarType === "custom" && editingProfile?.avatarDataUrl
      ? "custom"
      : "preset",
  );
  const [avatarId, setAvatarId] = useState(
    editingProfile?.avatarId && /^avatar[1-4]$/.test(editingProfile.avatarId)
      ? editingProfile.avatarId
      : avatarPresets[0].id,
  );
  const [avatarDataUrl, setAvatarDataUrl] = useState<string | null>(
    editingProfile?.avatarDataUrl ?? null,
  );
  const [error, setError] = useState<string | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);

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

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setImageError(null);
    const result = await processProfileImage(file);
    if (!result.ok || !result.dataUrl) {
      setImageError(result.error ?? "No se pudo cargar la imagen.");
      return;
    }
    setAvatarType("custom");
    setAvatarDataUrl(result.dataUrl);
  };

  const handleSelectPreset = (presetId: string) => {
    setAvatarType("preset");
    setAvatarId(presetId);
    setImageError(null);
  };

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
    onSubmit({
      name: trimmed,
      avatarType:
        avatarType === "custom" && avatarDataUrl ? "custom" : "preset",
      avatarId,
      avatarDataUrl: avatarType === "custom" ? avatarDataUrl : null,
    });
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
          <StyledLabel>{labels.profiles.modal.photoSectionLabel}</StyledLabel>
          <StyledPreviewRow>
            <ProfileAvatar
              name={name || "Vista previa"}
              avatarType={avatarType}
              avatarId={avatarId}
              avatarDataUrl={avatarDataUrl}
              size={68}
              bordered
            />
            <StyledUploadControls>
              <StyledUploadButtons>
                <StyledUploadButton>
                  <Upload size={14} />
                  {avatarType === "custom"
                    ? labels.profiles.modal.changePhotoButton
                    : labels.profiles.modal.uploadButton}
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(event) => void handleFileChange(event)}
                  />
                </StyledUploadButton>
                {avatarType === "custom" && (
                  <StyledResetPresetBtn
                    type="button"
                    onClick={() => handleSelectPreset(avatarId)}
                  >
                    {labels.profiles.modal.usePresetButton}
                  </StyledResetPresetBtn>
                )}
              </StyledUploadButtons>
              <StyledHint>{labels.profiles.modal.photoHint}</StyledHint>
              {imageError && <StyledErrorText>{imageError}</StyledErrorText>}
            </StyledUploadControls>
          </StyledPreviewRow>
        </StyledField>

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
                $selected={avatarType === "preset" && avatarId === preset.id}
                onClick={() => handleSelectPreset(preset.id)}
              >
                <StyledAvatarThumb src={preset.imageSrc} alt={preset.label} />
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
