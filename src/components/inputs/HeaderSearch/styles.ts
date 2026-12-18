import styled from "styled-components";

import { breakpoints, colors, radius, spacing } from "@design/tokens";
import type { MediaType } from "@enums/media";

const StyledWrapper = styled.div`
  position: relative;
  width: 100%;
  max-width: 340px;

  @media (max-width: ${breakpoints.desktop}) {
    max-width: 240px;
  }

  @media (max-width: ${breakpoints.tablet}) {
    max-width: none;
  }
`;

const StyledInputBox = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

const StyledSearchIcon = styled.span`
  position: absolute;
  left: 12px;
  color: ${colors.textMuted};
  display: inline-flex;
  pointer-events: none;
`;

const StyledInput = styled.input`
  width: 100%;
  height: 38px;
  padding: 0 34px 0 36px;
  border-radius: ${radius.full};
  border: 1px solid ${colors.borderStrong};
  background-color: ${colors.bgSurface};
  color: ${colors.textPrimary};
  font-size: 0.875rem;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    background-color 0.2s ease;

  &::placeholder {
    color: ${colors.textMuted};
  }

  &:focus {
    outline: none;
    border-color: ${colors.accentPrimary};
    box-shadow: 0 0 0 2px var(--color-accent-soft);
    background-color: ${colors.bgSecondary};
  }
`;

const StyledClearButton = styled.button`
  position: absolute;
  right: 8px;
  width: 22px;
  height: 22px;
  border-radius: ${radius.full};
  border: none;
  background-color: ${colors.bgElevated};
  color: ${colors.textSecondary};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  &:hover {
    color: ${colors.textPrimary};
  }
`;

const StyledDropdown = styled.div`
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  right: 0;
  min-width: 320px;
  max-height: 440px;
  overflow-y: auto;
  z-index: 200;
  border-radius: ${radius.lg};
  background-color: ${colors.bgSecondary};
  border: 1px solid ${colors.borderStrong};
  box-shadow: ${colors.cardShadow};
  display: flex;
  flex-direction: column;
  gap: ${spacing.s100};
  padding: ${spacing.s150};

  @media (max-width: ${breakpoints.tablet}) {
    min-width: 0;
  }
`;

const StyledFilterRow = styled.div`
  display: flex;
  gap: 6px;
`;

const StyledFilterChip = styled.button<{ $active: boolean }>`
  padding: 4px 10px;
  border-radius: ${radius.full};
  border: 1px solid
    ${({ $active }) => ($active ? colors.accentPrimary : colors.borderSubtle)};
  background-color: ${({ $active }) =>
    $active ? colors.accentSoft : "transparent"};
  color: ${({ $active }) =>
    $active ? colors.accentPrimary : colors.textSecondary};
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
`;

const StyledResultItem = styled.button<{ $highlighted: boolean }>`
  width: 100%;
  display: flex;
  align-items: center;
  gap: ${spacing.s150};
  padding: 8px;
  border-radius: ${radius.md};
  border: none;
  text-align: left;
  cursor: pointer;
  background-color: ${({ $highlighted }) =>
    $highlighted ? colors.surfaceHover : "transparent"};
  transition: background-color 0.12s ease;

  &:hover {
    background-color: ${colors.surfaceHover};
  }
`;

const StyledThumb = styled.img`
  width: 36px;
  height: 54px;
  object-fit: cover;
  border-radius: ${radius.sm};
  background-color: ${colors.bgSurface};
  flex-shrink: 0;
`;

const StyledThumbFallback = styled.div`
  width: 36px;
  height: 54px;
  border-radius: ${radius.sm};
  background-color: ${colors.bgSurface};
  color: ${colors.textMuted};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const StyledResultInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
  flex: 1;

  strong {
    font-size: 0.875rem;
    color: ${colors.textPrimary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

const StyledMetaRow = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.72rem;
  color: ${colors.textMuted};
`;

const StyledTypeTag = styled.span<{ $mediaType: MediaType }>`
  padding: 1px 6px;
  border-radius: 4px;
  font-size: 0.625rem;
  font-weight: 700;
  text-transform: uppercase;
  background-color: ${({ $mediaType }) =>
    $mediaType === "movie" ? colors.movieBadgeBg : colors.tvBadgeBg};
  color: ${({ $mediaType }) =>
    $mediaType === "movie" ? colors.movieBadgeText : colors.tvBadgeText};
`;

const StyledScoreTag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  color: ${colors.accentPrimary};
  font-weight: 700;
`;

const StyledStatusText = styled.p`
  padding: ${spacing.s150} ${spacing.s100};
  font-size: 0.8125rem;
  color: ${colors.textMuted};
  text-align: center;
`;

export {
  StyledClearButton,
  StyledDropdown,
  StyledFilterChip,
  StyledFilterRow,
  StyledInput,
  StyledInputBox,
  StyledMetaRow,
  StyledResultInfo,
  StyledResultItem,
  StyledScoreTag,
  StyledSearchIcon,
  StyledStatusText,
  StyledThumb,
  StyledThumbFallback,
  StyledTypeTag,
  StyledWrapper,
};
