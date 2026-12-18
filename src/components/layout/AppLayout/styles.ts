import { NavLink } from "react-router-dom";
import styled from "styled-components";

import { breakpoints, colors, radius, spacing } from "@design/tokens";

const StyledWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: ${colors.bgPrimary};
  transition:
    background-color 0.25s ease,
    color 0.25s ease;
`;

const StyledHeader = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: ${colors.bgHeader};
  backdrop-filter: blur(16px);
  border-bottom: 1px solid ${colors.borderSubtle};
  transition:
    background-color 0.25s ease,
    border-color 0.25s ease;
`;

const StyledHeaderInner = styled.div`
  max-width: 1380px;
  margin: 0 auto;
  padding: ${spacing.s150} ${spacing.s300};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.s200};

  @media (max-width: ${breakpoints.mobile}) {
    padding: ${spacing.s150} ${spacing.s200};
    gap: ${spacing.s100};
  }
`;

const StyledLeftGroup = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.s250};
  min-width: 0;
`;

const StyledBrand = styled(NavLink)`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.s100};
  font-family: "Plus Jakarta Sans", sans-serif;
  font-weight: 800;
  font-size: 1.2rem;
  letter-spacing: -0.025em;
  color: ${colors.textPrimary};
  flex-shrink: 0;

  img {
    width: 32px;
    height: 32px;
    object-fit: contain;
    display: block;
  }
`;

const StyledBrandAccent = styled.span`
  color: ${colors.accentPrimary};
`;

const StyledNav = styled.nav`
  display: flex;
  align-items: center;
  gap: 2px;

  @media (max-width: ${breakpoints.tablet}) {
    display: none;
  }
`;

const StyledNavLink = styled(NavLink)`
  padding: 8px 12px;
  border-radius: ${radius.md};
  font-size: 0.875rem;
  font-weight: 600;
  color: ${colors.textSecondary};
  white-space: nowrap;
  transition:
    background-color 0.15s ease,
    color 0.15s ease;

  &:hover {
    color: ${colors.textPrimary};
    background-color: ${colors.bgSurface};
  }

  &.active {
    color: ${colors.accentPrimary};
    background-color: ${colors.accentSoft};
  }
`;

const StyledDesktopSearch = styled.div`
  flex: 1;
  display: flex;
  justify-content: flex-end;
  min-width: 180px;

  @media (max-width: ${breakpoints.tablet}) {
    display: none;
  }
`;

const StyledRightActions = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.s100};
  flex-shrink: 0;
`;

const StyledIconButton = styled.button`
  width: 36px;
  height: 36px;
  border-radius: ${radius.full};
  border: 1px solid ${colors.borderStrong};
  background-color: ${colors.bgSurface};
  color: ${colors.textPrimary};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease;

  &:hover {
    border-color: ${colors.accentPrimary};
    color: ${colors.accentPrimary};
  }
`;

const StyledMobileSearchToggle = styled(StyledIconButton)`
  display: none;

  @media (max-width: ${breakpoints.tablet}) {
    display: inline-flex;
  }
`;

const StyledUserMenuWrapper = styled.div`
  position: relative;
`;

const StyledUserButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 12px 4px 4px;
  border-radius: ${radius.full};
  background-color: ${colors.bgSurface};
  border: 1px solid ${colors.borderStrong};
  color: ${colors.textPrimary};
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.15s ease;

  &:hover {
    border-color: ${colors.accentPrimary};
  }

  span {
    max-width: 120px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  @media (max-width: ${breakpoints.mobile}) {
    padding: 3px;
    span {
      display: none;
    }
  }
`;

const StyledUserDropdown = styled.div`
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  min-width: 200px;
  border-radius: ${radius.lg};
  background-color: ${colors.bgSecondary};
  border: 1px solid ${colors.borderStrong};
  box-shadow: ${colors.cardShadow};
  padding: 6px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  z-index: 200;
`;

const StyledMenuLink = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-radius: ${radius.md};
  font-size: 0.875rem;
  font-weight: 600;
  color: ${colors.textPrimary};

  &:hover {
    background-color: ${colors.surfaceHover};
  }
`;

const StyledMenuAction = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-radius: ${radius.md};
  border: none;
  background-color: transparent;
  font-size: 0.875rem;
  font-weight: 600;
  color: ${colors.dangerText};
  cursor: pointer;
  text-align: left;

  &:hover {
    background-color: ${colors.dangerSoft};
  }
`;

const StyledMobileMenuButton = styled(StyledIconButton)`
  display: none;
  border-radius: ${radius.md};

  @media (max-width: ${breakpoints.tablet}) {
    display: inline-flex;
  }
`;

const StyledMobileSearchBar = styled.div`
  display: none;
  padding: ${spacing.s100} ${spacing.s200} ${spacing.s150};
  background-color: ${colors.bgSecondary};
  border-bottom: 1px solid ${colors.borderSubtle};

  @media (max-width: ${breakpoints.tablet}) {
    display: block;
  }
`;

const StyledMobileDrawer = styled.nav`
  display: none;
  flex-direction: column;
  gap: ${spacing.s050};
  padding: ${spacing.s150} ${spacing.s200};
  background-color: ${colors.bgSecondary};
  border-bottom: 1px solid ${colors.borderSubtle};

  @media (max-width: ${breakpoints.tablet}) {
    display: flex;
  }
`;

const StyledMain = styled.main`
  flex: 1;
  width: 100%;
  max-width: 1380px;
  margin: 0 auto;
  padding: ${spacing.s400} ${spacing.s300};

  @media (max-width: ${breakpoints.mobile}) {
    padding: ${spacing.s250} ${spacing.s200};
  }
`;

const StyledFooter = styled.footer`
  border-top: 1px solid ${colors.borderSubtle};
  background-color: ${colors.bgSecondary};
  padding: ${spacing.s250} ${spacing.s300};
`;

const StyledFooterInner = styled.div`
  max-width: 1380px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.s150};
  flex-wrap: wrap;
  font-size: 0.8125rem;
  color: ${colors.textMuted};
`;

export {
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
};
