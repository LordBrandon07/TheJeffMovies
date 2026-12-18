import styled from "styled-components";

import { colors, radius, spacing } from "@design/tokens";

const StyledCatalog = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.s300};
`;

const StyledHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.s100};
`;

const StyledTitle = styled.h1`
  font-size: 2rem;
  font-weight: 800;
  color: ${colors.textPrimary};
`;

const StyledSubtitle = styled.p`
  font-size: 0.9375rem;
  color: ${colors.textMuted};
`;

const StyledToolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.s150};
  flex-wrap: wrap;
`;

const StyledTabGroup = styled.div`
  display: inline-flex;
  gap: ${spacing.s050};
  padding: 4px;
  border-radius: ${radius.lg};
  background-color: ${colors.bgSecondary};
  border: 1px solid ${colors.borderSubtle};
`;

const StyledTabButton = styled.button<{ $active: boolean }>`
  padding: ${spacing.s100} ${spacing.s200};
  border-radius: ${radius.md};
  border: none;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  background-color: ${({ $active }) =>
    $active ? colors.accentPrimary : "transparent"};
  color: ${({ $active }) =>
    $active ? colors.accentTextOn : colors.textSecondary};
`;

const StyledLoadMoreWrapper = styled.div`
  display: flex;
  justify-content: center;
  margin-top: ${spacing.s150};
`;

const StyledLoadMoreButton = styled.button`
  padding: ${spacing.s150} ${spacing.s350};
  border-radius: ${radius.md};
  border: 1px solid ${colors.borderStrong};
  background-color: ${colors.bgSurface};
  color: ${colors.textPrimary};
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    border-color: ${colors.accentPrimary};
    color: ${colors.accentPrimary};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const StyledErrorBox = styled.div`
  padding: ${spacing.s200};
  border-radius: ${radius.lg};
  background-color: ${colors.dangerSoft};
  border: 1px solid rgba(239, 68, 68, 0.35);
  color: ${colors.dangerText};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.s150};
  flex-wrap: wrap;
`;

const StyledRetryBtn = styled.button`
  padding: ${spacing.s075} ${spacing.s150};
  border-radius: ${radius.md};
  border: 1px solid ${colors.borderStrong};
  background: transparent;
  color: ${colors.dangerText};
  font-weight: 600;
  cursor: pointer;
`;

export {
  StyledCatalog,
  StyledErrorBox,
  StyledHeader,
  StyledLoadMoreButton,
  StyledLoadMoreWrapper,
  StyledRetryBtn,
  StyledSubtitle,
  StyledTabButton,
  StyledTabGroup,
  StyledTitle,
  StyledToolbar,
};
