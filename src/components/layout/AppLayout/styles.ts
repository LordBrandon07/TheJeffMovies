import { NavLink } from "react-router-dom";
import styled from "styled-components";

import { breakpoints, colors, radius, spacing } from "@design/tokens";

const StyledWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: ${colors.bgPrimary};
`;

const StyledHeader = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: rgba(11, 14, 20, 0.88);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid ${colors.borderSubtle};
`;

const StyledHeaderInner = styled.div`
  max-width: 1320px;
  margin: 0 auto;
  padding: ${spacing.s150} ${spacing.s300};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.s200};

  @media (max-width: ${breakpoints.mobile}) {
    padding: ${spacing.s150} ${spacing.s200};
  }
`;

const StyledBrand = styled(NavLink)`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.s100};
  font-family: "Outfit", sans-serif;
  font-weight: 800;
  font-size: 1.25rem;
  letter-spacing: -0.02em;
  color: ${colors.textPrimary};
  flex-shrink: 0;
`;

const StyledBrandBadge = styled.span`
  width: 34px;
  height: 34px;
  border-radius: ${radius.md};
  background: linear-gradient(135deg, ${colors.accentPrimary}, #ea580c);
  color: ${colors.bgPrimary};
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

const StyledBrandAccent = styled.span`
  color: ${colors.accentPrimary};
`;

const StyledNav = styled.nav`
  display: flex;
  align-items: center;
  gap: ${spacing.s050};

  @media (max-width: ${breakpoints.tablet}) {
    display: none;
  }
`;

const StyledNavLink = styled(NavLink)`
  padding: ${spacing.s100} ${spacing.s150};
  border-radius: ${radius.md};
  font-size: 0.9375rem;
  font-weight: 600;
  color: ${colors.textSecondary};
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

const StyledRightActions = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.s100};
`;

const StyledProfileButton = styled(NavLink)`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.s100};
  padding: 6px ${spacing.s150} 6px 6px;
  border-radius: ${radius.full};
  background-color: ${colors.bgSurface};
  border: 1px solid ${colors.borderStrong};
  color: ${colors.textPrimary};
  font-size: 0.875rem;
  font-weight: 600;
  transition: border-color 0.15s ease;

  &:hover {
    border-color: ${colors.accentPrimary};
  }
`;

const StyledAvatarBubble = styled.span<{ $gradient: string }>`
  width: 28px;
  height: 28px;
  border-radius: ${radius.full};
  background: ${({ $gradient }) => $gradient};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9375rem;
`;

const StyledCreateProfileBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.s075};
  padding: ${spacing.s100} ${spacing.s150};
  border-radius: ${radius.full};
  border: none;
  background-color: ${colors.accentPrimary};
  color: ${colors.bgPrimary};
  font-size: 0.875rem;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    background-color: ${colors.accentHover};
  }
`;

const StyledMobileMenuButton = styled.button`
  display: none;
  width: 38px;
  height: 38px;
  border-radius: ${radius.md};
  border: 1px solid ${colors.borderStrong};
  background-color: ${colors.bgSurface};
  color: ${colors.textPrimary};
  align-items: center;
  justify-content: center;
  cursor: pointer;

  @media (max-width: ${breakpoints.tablet}) {
    display: inline-flex;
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
  max-width: 1320px;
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
  max-width: 1320px;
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
};
