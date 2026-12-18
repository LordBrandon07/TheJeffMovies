import styled from "styled-components";

import { colors, radius, spacing } from "@design/tokens";
import type { MediaType } from "@enums/media";

const StyledCollection = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.s300};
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

const StyledStatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: ${spacing.s150};
`;

const StyledStatCard = styled.div`
  padding: ${spacing.s200};
  border-radius: ${radius.lg};
  background-color: ${colors.bgSecondary};
  border: 1px solid ${colors.borderSubtle};
  display: flex;
  flex-direction: column;
  gap: 4px;

  span {
    font-size: 0.8125rem;
    color: ${colors.textMuted};
  }

  strong {
    font-family: "Outfit", sans-serif;
    font-size: 1.75rem;
    font-weight: 800;
    color: ${colors.textPrimary};
  }
`;

const StyledTabsRow = styled.div`
  display: flex;
  gap: ${spacing.s075};
  flex-wrap: wrap;
`;

const StyledTabButton = styled.button<{ $active: boolean }>`
  padding: ${spacing.s100} ${spacing.s200};
  border-radius: ${radius.full};
  border: 1px solid
    ${({ $active }) => ($active ? colors.accentPrimary : colors.borderSubtle)};
  background-color: ${({ $active }) =>
    $active ? colors.accentSoft : colors.bgSecondary};
  color: ${({ $active }) =>
    $active ? colors.accentPrimary : colors.textSecondary};
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
`;

const StyledEntriesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: ${spacing.s200};
`;

const StyledEntryCard = styled.article`
  display: flex;
  gap: ${spacing.s150};
  padding: ${spacing.s150};
  border-radius: ${radius.lg};
  background-color: ${colors.bgSecondary};
  border: 1px solid ${colors.borderSubtle};
`;

const StyledPoster = styled.img`
  width: 84px;
  height: 126px;
  object-fit: cover;
  border-radius: ${radius.md};
  flex-shrink: 0;
  background-color: ${colors.bgSurface};
`;

const StyledPosterFallback = styled.div`
  width: 84px;
  height: 126px;
  border-radius: ${radius.md};
  flex-shrink: 0;
  background-color: ${colors.bgSurface};
  color: ${colors.textMuted};
  display: flex;
  align-items: center;
  justify-content: center;
`;

const StyledEntryBody = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: ${spacing.s100};
  flex: 1;
  min-width: 0;
`;

const StyledEntryTop = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const StyledEntryTitle = styled.h3`
  font-size: 1rem;
  font-weight: 700;
  color: ${colors.textPrimary};
`;

const StyledTypePill = styled.span<{ $mediaType: MediaType }>`
  align-self: flex-start;
  padding: 2px 8px;
  border-radius: ${radius.sm};
  font-size: 0.6875rem;
  font-weight: 700;
  text-transform: uppercase;
  background-color: ${({ $mediaType }) =>
    $mediaType === "movie" ? colors.movieBadgeBg : colors.tvBadgeBg};
  color: ${({ $mediaType }) =>
    $mediaType === "movie" ? colors.movieBadgeText : colors.tvBadgeText};
`;

const StyledRatingLine = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.s100};
  font-size: 0.875rem;
  font-weight: 700;
`;

const StyledCommentPreview = styled.p`
  font-size: 0.8125rem;
  color: ${colors.textMuted};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const StyledEntryActions = styled.div`
  display: flex;
  gap: ${spacing.s075};
  flex-wrap: wrap;
`;

const StyledSmallBtn = styled.button<{ $variant?: "primary" | "danger" }>`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 6px 10px;
  border-radius: ${radius.sm};
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid
    ${({ $variant }) =>
      $variant === "danger"
        ? "rgba(239, 68, 68, 0.35)"
        : $variant === "primary"
          ? colors.accentPrimary
          : colors.borderStrong};
  background-color: ${({ $variant }) => {
    if ($variant === "danger") return colors.dangerSoft;
    if ($variant === "primary") return colors.accentSoft;
    return colors.bgSurface;
  }};
  color: ${({ $variant }) => {
    if ($variant === "danger") return colors.dangerText;
    if ($variant === "primary") return colors.accentPrimary;
    return colors.textSecondary;
  }};
`;

export {
  StyledCollection,
  StyledCommentPreview,
  StyledEntriesGrid,
  StyledEntryActions,
  StyledEntryBody,
  StyledEntryCard,
  StyledEntryTitle,
  StyledEntryTop,
  StyledHeader,
  StyledPoster,
  StyledPosterFallback,
  StyledRatingLine,
  StyledSmallBtn,
  StyledStatCard,
  StyledStatsGrid,
  StyledTabButton,
  StyledTabsRow,
  StyledTypePill,
};
