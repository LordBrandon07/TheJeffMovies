import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Clapperboard, Menu, UserPlus, X } from "lucide-react";

import { ProfileFormModal } from "@components/modals/ProfileFormModal";
import { useProfile } from "@context/ProfileContext";
import { labels } from "@i18n/labels";
import { getAvatarById } from "@utils/formatters";

import {
  StyledAvatarBubble,
  StyledBrand,
  StyledBrandAccent,
  StyledBrandBadge,
  StyledCreateProfileBtn,
  StyledFooter,
  StyledFooterInner,
  StyledHeader,
  StyledHeaderInner,
  StyledMain,
  StyledMobileDrawer,
  StyledMobileMenuButton,
  StyledNav,
  StyledNavLink,
  StyledProfileButton,
  StyledRightActions,
  StyledWrapper,
} from "./styles";

const NAV_ITEMS = [
  { to: "/", label: labels.navigation.home, end: true },
  { to: "/movies", label: labels.navigation.movies },
  { to: "/series", label: labels.navigation.series },
  { to: "/collection", label: labels.navigation.collection },
  { to: "/ranking", label: labels.navigation.ranking },
];

function AppLayout() {
  const {
    activeProfile,
    isCreateModalOpen,
    openCreateModal,
    closeCreateModal,
    createProfile,
  } = useProfile();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeAvatar = activeProfile
    ? getAvatarById(activeProfile.avatarId)
    : null;

  return (
    <StyledWrapper>
      <StyledHeader>
        <StyledHeaderInner>
          <StyledBrand to="/" onClick={() => setMobileMenuOpen(false)}>
            <StyledBrandBadge>
              <Clapperboard size={18} />
            </StyledBrandBadge>
            <span>
              The<StyledBrandAccent>Jeff</StyledBrandAccent>Movies
            </span>
          </StyledBrand>

          <StyledNav>
            {NAV_ITEMS.map((item) => (
              <StyledNavLink key={item.to} to={item.to} end={item.end}>
                {item.label}
              </StyledNavLink>
            ))}
          </StyledNav>

          <StyledRightActions>
            {activeProfile && activeAvatar ? (
              <StyledProfileButton
                to="/profiles"
                title={labels.navigation.activeProfileLabel}
              >
                <StyledAvatarBubble $gradient={activeAvatar.gradient}>
                  {activeAvatar.emoji}
                </StyledAvatarBubble>
                <span>{activeProfile.name}</span>
              </StyledProfileButton>
            ) : (
              <StyledCreateProfileBtn type="button" onClick={openCreateModal}>
                <UserPlus size={16} />
                {labels.navigation.createProfile}
              </StyledCreateProfileBtn>
            )}

            <StyledMobileMenuButton
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={
                mobileMenuOpen
                  ? labels.navigation.closeMenu
                  : labels.navigation.openMenu
              }
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </StyledMobileMenuButton>
          </StyledRightActions>
        </StyledHeaderInner>

        {mobileMenuOpen && (
          <StyledMobileDrawer>
            {NAV_ITEMS.map((item) => (
              <StyledNavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </StyledNavLink>
            ))}
            <StyledNavLink
              to="/profiles"
              onClick={() => setMobileMenuOpen(false)}
            >
              {labels.navigation.profiles}
            </StyledNavLink>
          </StyledMobileDrawer>
        )}
      </StyledHeader>

      <StyledMain>
        <Outlet />
      </StyledMain>

      <StyledFooter>
        <StyledFooterInner>
          <strong>{labels.common.appName}</strong>
          <span>{labels.common.tmdbAttribution}</span>
        </StyledFooterInner>
      </StyledFooter>

      <ProfileFormModal
        isOpen={isCreateModalOpen}
        onClose={closeCreateModal}
        onSubmit={createProfile}
      />
    </StyledWrapper>
  );
}

export { AppLayout };
