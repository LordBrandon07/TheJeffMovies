import { CheckCircle2, Edit3, Trash2, UserPlus, Users } from "lucide-react";

import { EmptyState } from "@components/feedback/EmptyState";
import { ProfileAvatar } from "@components/feedback/ProfileAvatar";
import { ProfileFormModal } from "@components/modals/ProfileFormModal";
import { labels } from "@i18n/labels";
import type { IProfile, IProfileInput } from "@ptypes/profile.types";
import { formatShortDate } from "@utils/formatters";

import {
  StyledActions,
  StyledActiveBadge,
  StyledCard,
  StyledCardHeader,
  StyledConfirmActions,
  StyledConfirmBackdrop,
  StyledConfirmBox,
  StyledCounts,
  StyledGrid,
  StyledHeaderText,
  StyledIconBtn,
  StyledNameBlock,
  StyledNewButton,
  StyledProfiles,
  StyledSwitchBtn,
  StyledTopBar,
} from "./styles";

interface IProfilesUIProps {
  profiles: IProfile[];
  activeProfileId: string | null;
  getProfileCounts: (profileId: string) => {
    watchedCount: number;
    ratedCount: number;
  };
  isModalOpen: boolean;
  editingProfile: IProfile | null;
  deletingProfile: IProfile | null;
  onOpenCreate: () => void;
  onOpenEdit: (profile: IProfile) => void;
  onCloseModal: () => void;
  onSubmitProfile: (input: IProfileInput) => void;
  onSelectProfile: (id: string) => void;
  onRequestDelete: (profile: IProfile) => void;
  onCancelDelete: () => void;
  onConfirmDelete: () => void;
}

function ProfilesUI({
  profiles,
  activeProfileId,
  getProfileCounts,
  isModalOpen,
  editingProfile,
  deletingProfile,
  onOpenCreate,
  onOpenEdit,
  onCloseModal,
  onSubmitProfile,
  onSelectProfile,
  onRequestDelete,
  onCancelDelete,
  onConfirmDelete,
}: IProfilesUIProps) {
  return (
    <StyledProfiles>
      <StyledTopBar>
        <StyledHeaderText>
          <h1>{labels.profiles.pageTitle}</h1>
          <p>{labels.profiles.pageSubtitle}</p>
        </StyledHeaderText>

        <StyledNewButton type="button" onClick={onOpenCreate}>
          <UserPlus size={18} />
          {labels.profiles.newProfile}
        </StyledNewButton>
      </StyledTopBar>

      {profiles.length === 0 ? (
        <EmptyState
          icon={<Users size={24} />}
          title={labels.profiles.emptyTitle}
          description={labels.profiles.emptyDescription}
          actionLabel={labels.profiles.newProfile}
          onAction={onOpenCreate}
        />
      ) : (
        <StyledGrid>
          {profiles.map((profile) => {
            const isActive = profile.id === activeProfileId;
            const counts = getProfileCounts(profile.id);

            return (
              <StyledCard key={profile.id} $isActive={isActive}>
                <StyledCardHeader>
                  <ProfileAvatar
                    name={profile.name}
                    avatarType={profile.avatarType}
                    avatarId={profile.avatarId}
                    avatarDataUrl={profile.avatarDataUrl}
                    size={56}
                    bordered
                  />
                  <StyledNameBlock>
                    <h3>{profile.name}</h3>
                    <span>
                      {labels.profiles.createdOn}{" "}
                      {formatShortDate(profile.createdAt)}
                    </span>
                    {isActive && (
                      <StyledActiveBadge>
                        <CheckCircle2 size={12} />
                        {labels.profiles.activeBadge}
                      </StyledActiveBadge>
                    )}
                  </StyledNameBlock>
                </StyledCardHeader>

                <StyledCounts>
                  <span>
                    <strong>{counts.watchedCount}</strong>{" "}
                    {labels.profiles.watchedCount}
                  </span>
                  <span>
                    <strong>{counts.ratedCount}</strong>{" "}
                    {labels.profiles.ratedCount}
                  </span>
                </StyledCounts>

                <StyledActions>
                  {!isActive && (
                    <StyledSwitchBtn
                      type="button"
                      onClick={() => onSelectProfile(profile.id)}
                    >
                      {labels.profiles.switchToProfile}
                    </StyledSwitchBtn>
                  )}

                  <StyledIconBtn
                    type="button"
                    onClick={() => onOpenEdit(profile)}
                  >
                    <Edit3 size={14} />
                    {labels.profiles.editProfile}
                  </StyledIconBtn>

                  <StyledIconBtn
                    type="button"
                    $danger
                    onClick={() => onRequestDelete(profile)}
                  >
                    <Trash2 size={14} />
                    {labels.profiles.deleteProfile}
                  </StyledIconBtn>
                </StyledActions>
              </StyledCard>
            );
          })}
        </StyledGrid>
      )}

      <ProfileFormModal
        isOpen={isModalOpen}
        editingProfile={editingProfile}
        onClose={onCloseModal}
        onSubmit={onSubmitProfile}
      />

      {deletingProfile && (
        <StyledConfirmBackdrop onClick={onCancelDelete}>
          <StyledConfirmBox onClick={(event) => event.stopPropagation()}>
            <h3>{labels.profiles.confirmDeleteTitle}</h3>
            <p>
              <strong>{deletingProfile.name}:</strong>{" "}
              {labels.profiles.confirmDeleteDescription}
            </p>
            <StyledConfirmActions>
              <StyledIconBtn type="button" onClick={onCancelDelete}>
                {labels.common.cancel}
              </StyledIconBtn>
              <StyledIconBtn type="button" $danger onClick={onConfirmDelete}>
                {labels.profiles.confirmDeleteAction}
              </StyledIconBtn>
            </StyledConfirmActions>
          </StyledConfirmBox>
        </StyledConfirmBackdrop>
      )}
    </StyledProfiles>
  );
}

export { ProfilesUI };
export type { IProfilesUIProps };
