import styled from "styled-components";

import { colors, radius, spacing } from "@design/tokens";

const StyledBackdrop = styled.div`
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

const StyledDialog = styled.div`
  width: 100%;
  max-width: 560px;
  max-height: 92vh;
  overflow-y: auto;
  border-radius: ${radius.xl};
  background-color: ${colors.bgSecondary};
  border: 1px solid ${colors.borderStrong};
  padding: ${spacing.s300};
  display: flex;
  flex-direction: column;
  gap: ${spacing.s200};
  box-shadow: ${colors.cardShadow};
`;

const StyledHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: ${spacing.s150};
`;

const StyledMediaPreview = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.s150};
`;

const StyledThumb = styled.img`
  width: 48px;
  height: 72px;
  object-fit: cover;
  border-radius: ${radius.sm};
  background-color: ${colors.bgSurface};
  flex-shrink: 0;
`;

const StyledThumbFallback = styled.div`
  width: 48px;
  height: 72px;
  border-radius: ${radius.sm};
  background-color: ${colors.bgSurface};
  color: ${colors.textMuted};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const StyledTitle = styled.h2`
  font-size: 1.25rem;
  font-weight: 700;
  color: ${colors.textPrimary};
`;

const StyledMediaTitle = styled.p`
  font-size: 0.9375rem;
  font-weight: 600;
  color: ${colors.accentPrimary};
  margin-top: 2px;
`;

const StyledSubtitle = styled.p`
  font-size: 0.875rem;
  line-height: 1.45;
  color: ${colors.textMuted};
`;

const StyledCloseButton = styled.button`
  width: 34px;
  height: 34px;
  border-radius: ${radius.full};
  border: 1px solid ${colors.borderSubtle};
  background-color: ${colors.bgSurface};
  color: ${colors.textSecondary};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;

  &:hover {
    color: ${colors.textPrimary};
    border-color: ${colors.borderStrong};
  }
`;

const StyledFieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.s075};
`;

const StyledLabel = styled.label`
  font-size: 0.875rem;
  font-weight: 600;
  color: ${colors.textSecondary};
`;

const StyledDecimalRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.s150};
  flex-wrap: wrap;
`;

const StyledScoreInput = styled.input`
  width: 120px;
  padding: ${spacing.s100} ${spacing.s150};
  border-radius: ${radius.md};
  border: 2px solid ${colors.borderStrong};
  background-color: ${colors.bgPrimary};
  color: ${colors.textPrimary};
  font-family: "Outfit", sans-serif;
  font-size: 1.25rem;
  font-weight: 800;
  text-align: center;

  &:focus {
    outline: none;
    border-color: ${colors.accentPrimary};
  }
`;

const StyledSlider = styled.input`
  flex: 1;
  min-width: 160px;
  accent-color: ${colors.accentPrimary};
  cursor: pointer;
`;

const StyledErrorText = styled.span`
  font-size: 0.8125rem;
  color: ${colors.dangerText};
`;

const StyledScoreGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: ${spacing.s075};

  @media (max-width: 500px) {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }
`;

const StyledScoreButton = styled.button<{
  $selected: boolean;
  $tone: "high" | "medium" | "low";
}>`
  height: 38px;
  border-radius: ${radius.md};
  font-weight: 700;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.15s ease;
  border: 1px solid
    ${({ $selected, $tone }) => {
      if (!$selected) return colors.borderStrong;
      if ($tone === "high") return colors.success;
      if ($tone === "medium") return colors.accentPrimary;
      return colors.danger;
    }};
  background-color: ${({ $selected, $tone }) => {
    if (!$selected) return colors.bgSurface;
    if ($tone === "high") return colors.success;
    if ($tone === "medium") return colors.accentPrimary;
    return colors.danger;
  }};
  color: ${({ $selected }) => ($selected ? "#ffffff" : colors.textPrimary)};

  &:hover {
    transform: translateY(-1px);
    border-color: ${colors.accentPrimary};
  }
`;

const StyledTextarea = styled.textarea`
  width: 100%;
  min-height: 92px;
  resize: vertical;
  padding: ${spacing.s150};
  border-radius: ${radius.md};
  border: 1px solid ${colors.borderStrong};
  background-color: ${colors.bgPrimary};
  color: ${colors.textPrimary};
  font-size: 0.9375rem;
  line-height: 1.5;

  &::placeholder {
    color: ${colors.textMuted};
  }

  &:focus {
    outline: none;
    border-color: ${colors.accentPrimary};
  }
`;

const StyledActions = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.s100};
`;

const StyledPrimaryButton = styled.button`
  width: 100%;
  padding: ${spacing.s150} ${spacing.s200};
  border-radius: ${radius.md};
  border: none;
  background-color: ${colors.accentPrimary};
  color: ${colors.accentTextOn};
  font-weight: 700;
  font-size: 0.9375rem;
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    opacity 0.15s ease;

  &:hover:not(:disabled) {
    background-color: ${colors.accentHover};
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`;

const StyledSecondaryRow = styled.div`
  display: flex;
  gap: ${spacing.s100};
  flex-wrap: wrap;
`;

const StyledSecondaryButton = styled.button`
  flex: 1;
  min-width: 130px;
  padding: ${spacing.s100} ${spacing.s150};
  border-radius: ${radius.md};
  border: 1px solid ${colors.borderStrong};
  background-color: ${colors.bgSurface};
  color: ${colors.textSecondary};
  font-weight: 600;
  font-size: 0.875rem;
  cursor: pointer;

  &:hover {
    color: ${colors.textPrimary};
    border-color: ${colors.textMuted};
  }
`;

const StyledDangerButton = styled.button`
  padding: ${spacing.s100} ${spacing.s150};
  border-radius: ${radius.md};
  border: 1px solid rgba(239, 68, 68, 0.35);
  background-color: ${colors.dangerSoft};
  color: ${colors.dangerText};
  font-weight: 600;
  font-size: 0.875rem;
  cursor: pointer;

  &:hover {
    opacity: 0.9;
  }
`;

export {
  StyledActions,
  StyledBackdrop,
  StyledCloseButton,
  StyledDangerButton,
  StyledDecimalRow,
  StyledDialog,
  StyledErrorText,
  StyledFieldGroup,
  StyledHeader,
  StyledLabel,
  StyledMediaPreview,
  StyledMediaTitle,
  StyledPrimaryButton,
  StyledScoreButton,
  StyledScoreGrid,
  StyledScoreInput,
  StyledSecondaryButton,
  StyledSecondaryRow,
  StyledSlider,
  StyledSubtitle,
  StyledTextarea,
  StyledThumb,
  StyledThumbFallback,
  StyledTitle,
};
