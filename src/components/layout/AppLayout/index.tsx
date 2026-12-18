import { useState } from "react";
import { Outlet } from "react-router-dom";
import {
  Clapperboard,
  Menu,
  Monitor,
  Moon,
  Sun,
  UserPlus,
  X,
} from "lucide-react";

import { ProfileAvatar } from "@components/feedback/ProfileAvatar";
import { ProfileFormModal } from "@components/modals/ProfileFormModal";
import { useProfile } from "@context/ProfileContext";
import { useTheme } from "@context/ThemeContext";
import { labels } from "@i18n/labels";

import {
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
  StyledThemeButton,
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
  const { preference, cycleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const themeLabel =
    preference === "dark"
      ? labels.navigation.themeDark
      : preference === "light"
        ? labels.navigation.themeLight
        : labels.navigation.themeAuto;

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
            <StyledThemeButton
              type="button"
              onClick={cycleTheme}
              title={`${themeLabel} (clic para cambiar)`}
              aria-label={themeLabel}
            >
              {preference === "dark" ? (
                <Moon size={17} />
              ) : preference === "light" ? (
                <Sun size={17} />
              ) : (
                <Monitor size={17} />
              )}
            </StyledThemeButton>

            {activeProfile ? (
              <StyledProfileButton
                to="/profiles"
                title={labels.navigation.activeProfileLabel}
              >
                <ProfileAvatar
                  name={activeProfile.name}
                  avatarType={activeProfile.avatarType}
                  avatarId={activeProfile.avatarId}
                  avatarDataUrl={activeProfile.avatarDataUrl}
                  size={28}
                />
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
        onSubmit={(input) => {
          void createProfile(input);
        }}
      />
    </StyledWrapper>
  );
}

export { AppLayout };
