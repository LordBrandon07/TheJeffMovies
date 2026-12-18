import styled from "styled-components";

import { colors, radius, spacing } from "@design/tokens";

const StyledProfiles = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.s300};
`;

const StyledTopBar = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: ${spacing.s200};
  flex-wrap: wrap;
`;

const StyledHeaderText = styled.div`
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
    max-width: 680px;
    color: ${colors.textMuted};
  }
`;

const StyledNewButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.s100};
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

const StyledGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: ${spacing.s200};
`;

const StyledCard = styled.article<{ $isActive: boolean }>`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: ${spacing.s200};
  padding: ${spacing.s250};
  border-radius: ${radius.xl};
  background-color: ${colors.bgSecondary};
  border: 2px solid
    ${({ $isActive }) =>
      $isActive ? colors.accentPrimary : colors.borderSubtle};
`;

const StyledCardHeader = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.s150};
`;

const StyledAvatar = styled.div<{ $gradient: string }>`
  width: 56px;
  height: 56px;
  border-radius: ${radius.full};
  background: ${({ $gradient }) => $gradient};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.75rem;
  flex-shrink: 0;
`;

const StyledNameBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;

  h3 {
    font-size: 1.125rem;
    font-weight: 700;
    color: ${colors.textPrimary};
  }

  span {
    font-size: 0.75rem;
    color: ${colors.textMuted};
  }
`;

const StyledActiveBadge = styled.span`
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  border-radius: ${radius.full};
  background-color: ${colors.accentSoft};
  color: ${colors.accentPrimary};
  font-size: 0.75rem;
  font-weight: 700;
`;

const StyledCounts = styled.div`
  display: flex;
  gap: ${spacing.s200};
  padding: ${spacing.s150};
  border-radius: ${radius.md};
  background-color: ${colors.bgPrimary};
  border: 1px solid ${colors.borderSubtle};
  font-size: 0.875rem;
  color: ${colors.textSecondary};

  strong {
    color: ${colors.textPrimary};
  }
`;

const StyledActions = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.s100};
  flex-wrap: wrap;
`;

const StyledSwitchBtn = styled.button`
  flex: 1;
  padding: ${spacing.s100} ${spacing.s150};
  border-radius: ${radius.md};
  border: none;
  background-color: ${colors.accentPrimary};
  color: ${colors.accentTextOn};
  font-weight: 700;
  font-size: 0.875rem;
  cursor: pointer;

  &:hover {
    background-color: ${colors.accentHover};
  }
`;

const StyledIconBtn = styled.button<{ $danger?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: ${spacing.s100} ${spacing.s150};
  border-radius: ${radius.md};
  border: 1px solid
    ${({ $danger }) =>
      $danger ? "rgba(239, 68, 68, 0.35)" : colors.borderStrong};
  background-color: ${({ $danger }) =>
    $danger ? colors.dangerSoft : colors.bgSurface};
  color: ${({ $danger }) =>
    $danger ? colors.dangerText : colors.textSecondary};
  font-size: 0.8125rem;
  font-weight: 600;
  cursor: pointer;
`;

const StyledConfirmBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  background-color: ${colors.bgOverlay};
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${spacing.s200};
`;

const StyledConfirmBox = styled.div`
  width: 100%;
  max-width: 420px;
  padding: ${spacing.s300};
  border-radius: ${radius.xl};
  background-color: ${colors.bgSecondary};
  border: 1px solid ${colors.borderStrong};
  display: flex;
  flex-direction: column;
  gap: ${spacing.s200};

  h3 {
    font-size: 1.25rem;
    color: ${colors.textPrimary};
  }

  p {
    font-size: 0.9375rem;
    line-height: 1.5;
    color: ${colors.textMuted};
  }
`;

const StyledConfirmActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: ${spacing.s100};
`;

export {
  StyledActions,
  StyledActiveBadge,
  StyledAvatar,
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
};
