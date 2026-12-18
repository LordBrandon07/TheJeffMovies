import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Edit3, LogOut } from "lucide-react";

import { ProfileAvatar } from "@components/feedback/ProfileAvatar";
import { ProfileFormModal } from "@components/modals/ProfileFormModal";
import { WatchlistSection } from "@components/watchlist/WatchlistSection";
import { labels } from "@i18n/labels";
import type { ICollectionStats } from "@ptypes/collection.types";
import type { IProfile, IProfileInput } from "@ptypes/profile.types";
import { formatShortDate } from "@utils/formatters";

import {
  StyledActionsRow,
  StyledDangerButton,
  StyledErrorBanner,
  StyledHeader,
  StyledIdentityInfo,
  StyledIdentityRow,
  StyledMetaLine,
  StyledPrimaryButton,
  StyledProfileCard,
  StyledProfilePage,
  StyledStatBox,
  StyledStatsGrid,
} from "./styles";

interface IProfilesUIProps {
  profile: IProfile | null;
  email: string;
  stats: ICollectionStats;
  syncError: string | null;
  isModalOpen: boolean;
  onOpenEdit: () => void;
  onCloseModal: () => void;
  onSubmitProfile: (input: IProfileInput) => void;
  onSignOut: () => void;
}

function ProfilesUI({
  profile,
  email,
  stats,
  syncError,
  isModalOpen,
  onOpenEdit,
  onCloseModal,
  onSubmitProfile,
  onSignOut,
}: IProfilesUIProps) {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash === "#ver-proximamente") {
      const target = document.getElementById("ver-proximamente");
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [hash]);

  return (
    <StyledProfilePage>
      <StyledHeader>
        <h1>{labels.profiles.pageTitle}</h1>
        <p>{labels.profiles.pageSubtitle}</p>
      </StyledHeader>

      {syncError && (
        <StyledErrorBanner>
          <strong>{labels.profiles.syncErrorTitle}:</strong> {syncError}
        </StyledErrorBanner>
      )}

      {profile && (
        <StyledProfileCard>
          <StyledIdentityRow>
            <ProfileAvatar
              name={profile.name}
              avatarType={profile.avatarType}
              avatarId={profile.avatarId}
              avatarDataUrl={profile.avatarDataUrl}
              size={84}
              bordered
            />
            <StyledIdentityInfo>
              <h2>{profile.name}</h2>
              {email && (
                <StyledMetaLine>
                  {labels.profiles.emailLabel}: {email}
                </StyledMetaLine>
              )}
              <StyledMetaLine>
                {labels.profiles.memberSince}{" "}
                {formatShortDate(profile.createdAt)}
              </StyledMetaLine>
            </StyledIdentityInfo>
          </StyledIdentityRow>

          <StyledStatsGrid>
            <StyledStatBox>
              <strong>{stats.totalWatched}</strong>
              <span>{labels.profiles.watchedCount}</span>
            </StyledStatBox>
            <StyledStatBox>
              <strong>{stats.ratedCount}</strong>
              <span>{labels.profiles.ratedCount}</span>
            </StyledStatBox>
            <StyledStatBox>
              <strong>{stats.pendingRatingCount}</strong>
              <span>{labels.profiles.pendingCount}</span>
            </StyledStatBox>
          </StyledStatsGrid>

          <StyledActionsRow>
            <StyledPrimaryButton type="button" onClick={onOpenEdit}>
              <Edit3 size={16} />
              {labels.profiles.editProfile}
            </StyledPrimaryButton>
            <StyledDangerButton type="button" onClick={onSignOut}>
              <LogOut size={16} />
              {labels.profiles.signOut}
            </StyledDangerButton>
          </StyledActionsRow>
        </StyledProfileCard>
      )}

      <WatchlistSection />

      <ProfileFormModal
        isOpen={isModalOpen}
        editingProfile={profile}
        onClose={onCloseModal}
        onSubmit={onSubmitProfile}
      />
    </StyledProfilePage>
  );
}

export { ProfilesUI };
export type { IProfilesUIProps };
