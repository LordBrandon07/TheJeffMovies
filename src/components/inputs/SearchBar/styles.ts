import styled from "styled-components";

import { breakpoints, colors, radius, spacing } from "@design/tokens";

const StyledSearchContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.s200};
  width: 100%;
`;

const StyledControlsRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.s150};
  flex-wrap: wrap;

  @media (max-width: ${breakpoints.mobile}) {
    flex-direction: column;
    align-items: stretch;
  }
`;

const StyledInputWrapper = styled.div`
  position: relative;
  flex: 1;
  min-width: 240px;
  display: flex;
  align-items: center;
`;

const StyledSearchIcon = styled.span`
  position: absolute;
  left: ${spacing.s200};
  color: ${colors.textMuted};
  display: flex;
  pointer-events: none;
`;

const StyledInput = styled.input`
  width: 100%;
  padding: ${spacing.s150} ${spacing.s500} ${spacing.s150} ${spacing.s600};
  border-radius: ${radius.lg};
  border: 1px solid ${colors.borderStrong};
  background-color: ${colors.bgSecondary};
  color: ${colors.textPrimary};
  font-size: 1rem;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;

  &::placeholder {
    color: ${colors.textMuted};
  }

  &:focus {
    outline: none;
    border-color: ${colors.accentPrimary};
    box-shadow: 0 0 0 3px ${colors.accentSoft};
  }
`;

const StyledClearButton = styled.button`
  position: absolute;
  right: ${spacing.s150};
  width: 28px;
  height: 28px;
  border-radius: ${radius.full};
  border: none;
  background-color: ${colors.bgElevated};
  color: ${colors.textSecondary};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    color 0.15s ease;

  &:hover {
    background-color: ${colors.borderStrong};
    color: ${colors.textPrimary};
  }
`;

const StyledFilterGroup = styled.div`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.s050};
  padding: 4px;
  border-radius: ${radius.lg};
  background-color: ${colors.bgSecondary};
  border: 1px solid ${colors.borderSubtle};
`;

const StyledFilterPill = styled.button<{ $active: boolean }>`
  padding: ${spacing.s100} ${spacing.s200};
  border-radius: ${radius.md};
  border: none;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    color 0.15s ease;
  background-color: ${({ $active }) =>
    $active ? colors.accentPrimary : "transparent"};
  color: ${({ $active }) =>
    $active ? colors.accentTextOn : colors.textSecondary};

  &:hover {
    color: ${({ $active }) =>
      $active ? colors.accentTextOn : colors.textPrimary};
  }
`;

const StyledResultsPanel = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.s200};
  padding: ${spacing.s250};
  border-radius: ${radius.lg};
  background-color: ${colors.bgSecondary};
  border: 1px solid ${colors.borderSubtle};
`;

const StyledResultsHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.s150};
`;

const StyledResultsTitle = styled.h3`
  font-size: 1.0625rem;
  font-weight: 700;
  color: ${colors.textPrimary};
`;

const StyledResultsCount = styled.span`
  font-size: 0.875rem;
  color: ${colors.textMuted};
`;

const StyledErrorBox = styled.div`
  padding: ${spacing.s200};
  border-radius: ${radius.md};
  background-color: ${colors.dangerSoft};
  border: 1px solid rgba(239, 68, 68, 0.35);
  color: ${colors.dangerText};
  font-size: 0.9375rem;
`;

export {
  StyledClearButton,
  StyledControlsRow,
  StyledErrorBox,
  StyledFilterGroup,
  StyledFilterPill,
  StyledInput,
  StyledInputWrapper,
  StyledResultsCount,
  StyledResultsHeader,
  StyledResultsPanel,
  StyledResultsTitle,
  StyledSearchContainer,
  StyledSearchIcon,
};
