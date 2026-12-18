import { useEffect, useRef, useState } from "react";
import { Outlet } from "react-router-dom";
import {
  Bookmark,
  LogOut,
  Menu,
  Monitor,
  Moon,
  Search,
  Sun,
  User,
  X,
} from "lucide-react";

import logoSvg from "@assets/images/logo.svg";
import { ProfileAvatar } from "@components/feedback/ProfileAvatar";
import { HeaderSearch } from "@components/inputs/HeaderSearch";
import { useProfile } from "@context/ProfileContext";
import { useTheme } from "@context/ThemeContext";
import { labels } from "@i18n/labels";

import {
  StyledBrand,
  StyledBrandAccent,
  StyledDesktopSearch,
  StyledFooter,
  StyledFooterInner,
  StyledHeader,
  StyledHeaderInner,
  StyledIconButton,
  StyledLeftGroup,
  StyledMain,
  StyledMenuAction,
  StyledMenuLink,
  StyledMobileDrawer,
  StyledMobileMenuButton,
  StyledMobileSearchBar,
  StyledMobileSearchToggle,
  StyledNav,
  StyledNavLink,
  StyledRightActions,
  StyledUserButton,
  StyledUserDropdown,
  StyledUserMenuWrapper,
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
  const { activeProfile, signOutUser } = useProfile();
  const { preference, cycleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(event.target as Node)
      ) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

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
          <StyledLeftGroup>
            <StyledBrand to="/" onClick={() => setMobileMenuOpen(false)}>
              <img src={logoSvg} alt={labels.common.appName} />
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
          </StyledLeftGroup>

          <StyledDesktopSearch>
            <HeaderSearch />
          </StyledDesktopSearch>

          <StyledRightActions>
            <StyledMobileSearchToggle
              type="button"
              onClick={() => {
                setMobileSearchOpen((prev) => !prev);
                setMobileMenuOpen(false);
              }}
              aria-label={
                mobileSearchOpen
                  ? labels.navigation.closeSearch
                  : labels.navigation.openSearch
              }
            >
              {mobileSearchOpen ? <X size={17} /> : <Search size={17} />}
            </StyledMobileSearchToggle>

            <StyledIconButton
              type="button"
              onClick={cycleTheme}
              title={`${themeLabel} (clic para cambiar)`}
              aria-label={themeLabel}
            >
              {preference === "dark" ? (
                <Moon size={16} />
              ) : preference === "light" ? (
                <Sun size={16} />
              ) : (
                <Monitor size={16} />
              )}
            </StyledIconButton>

            <StyledUserMenuWrapper ref={userMenuRef}>
              <StyledUserButton
                type="button"
                onClick={() => setUserMenuOpen((prev) => !prev)}
                aria-expanded={userMenuOpen}
                aria-label={labels.navigation.profile}
              >
                <ProfileAvatar
                  name={activeProfile?.name ?? "Usuario"}
                  avatarType={activeProfile?.avatarType}
                  avatarId={activeProfile?.avatarId}
                  avatarDataUrl={activeProfile?.avatarDataUrl}
                  size={28}
                />
                <span>{activeProfile?.name ?? "Mi cuenta"}</span>
              </StyledUserButton>

              {userMenuOpen && (
                <StyledUserDropdown>
                  <StyledMenuLink
                    to="/profile"
                    onClick={() => setUserMenuOpen(false)}
                  >
                    <User size={15} />
                    {labels.navigation.profile}
                  </StyledMenuLink>
                  <StyledMenuLink
                    to="/profile#ver-proximamente"
                    onClick={() => setUserMenuOpen(false)}
                  >
                    <Bookmark size={15} />
                    {labels.navigation.watchlist}
                  </StyledMenuLink>
                  <StyledMenuAction
                    type="button"
                    onClick={() => {
                      setUserMenuOpen(false);
                      void signOutUser();
                    }}
                  >
                    <LogOut size={15} />
                    {labels.navigation.signOut}
                  </StyledMenuAction>
                </StyledUserDropdown>
              )}
            </StyledUserMenuWrapper>

            <StyledMobileMenuButton
              type="button"
              onClick={() => {
                setMobileMenuOpen((prev) => !prev);
                setMobileSearchOpen(false);
              }}
              aria-label={
                mobileMenuOpen
                  ? labels.navigation.closeMenu
                  : labels.navigation.openMenu
              }
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </StyledMobileMenuButton>
          </StyledRightActions>
        </StyledHeaderInner>

        {mobileSearchOpen && (
          <StyledMobileSearchBar>
            <HeaderSearch
              autoFocus
              onNavigate={() => setMobileSearchOpen(false)}
            />
          </StyledMobileSearchBar>
        )}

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
              to="/profile"
              onClick={() => setMobileMenuOpen(false)}
            >
              {labels.navigation.profile}
            </StyledNavLink>
            <StyledNavLink
              to="/profile#ver-proximamente"
              onClick={() => setMobileMenuOpen(false)}
            >
              {labels.navigation.watchlist}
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
    </StyledWrapper>
  );
}

export { AppLayout };
