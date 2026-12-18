import styled from "styled-components";

import { breakpoints, colors, radius, spacing } from "@design/tokens";

const StyledProfilePage = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.s300};
  max-width: 820px;
`;

const StyledHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.s075};

  h1 {
    font-size: 2rem;
    font-weight: 800;
    color: ${colors.textPrimary};
  }

  p {
    font-size: 0.9375rem;
    color: ${colors.textMuted};
  }
`;

const StyledErrorBanner = styled.div`
  padding: ${spacing.s200};
  border-radius: ${radius.lg};
  background-color: ${colors.dangerSoft};
  border: 1px solid rgba(239, 68, 68, 0.35);
  color: ${colors.dangerText};
  font-size: 0.9375rem;
`;

const StyledProfileCard = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.s300};
  padding: ${spacing.s400};
  border-radius: ${radius.xl};
  background-color: ${colors.bgSecondary};
  border: 1px solid ${colors.borderStrong};

  @media (max-width: ${breakpoints.mobile}) {
    padding: ${spacing.s250};
  }
`;

const StyledIdentityRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.s250};
  flex-wrap: wrap;
`;

const StyledIdentityInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;

  h2 {
    font-size: 1.5rem;
    font-weight: 800;
    color: ${colors.textPrimary};
  }
`;

const StyledMetaLine = styled.span`
  font-size: 0.875rem;
  color: ${colors.textMuted};
`;

const StyledStatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${spacing.s150};

  @media (max-width: ${breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

const StyledStatBox = styled.div`
  padding: ${spacing.s200};
  border-radius: ${radius.lg};
  background-color: ${colors.bgSurface};
  border: 1px solid ${colors.borderSubtle};
  display: flex;
  flex-direction: column;
  gap: 4px;

  strong {
    font-family: "Plus Jakarta Sans", sans-serif;
    font-size: 1.75rem;
    font-weight: 800;
    color: ${colors.accentPrimary};
  }

  span {
    font-size: 0.8125rem;
    color: ${colors.textMuted};
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
`;

const StyledActionsRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.s150};
  flex-wrap: wrap;
`;

const StyledPrimaryButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.s075};
  padding: ${spacing.s150} ${spacing.s250};
  border-radius: ${radius.md};
  border: none;
  background-color: ${colors.accentPrimary};
  color: ${colors.accentTextOn};
  font-weight: 700;
  font-size: 0.9375rem;
  cursor: pointer;

  &:hover {
    background-color: ${colors.accentHover};
  }
`;

const StyledDangerButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.s075};
  padding: ${spacing.s150} ${spacing.s250};
  border-radius: ${radius.md};
  border: 1px solid rgba(239, 68, 68, 0.35);
  background-color: ${colors.dangerSoft};
  color: ${colors.dangerText};
  font-weight: 600;
  font-size: 0.9375rem;
  cursor: pointer;

  &:hover {
    opacity: 0.9;
  }
`;

export {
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
};
