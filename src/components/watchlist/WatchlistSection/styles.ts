import styled from "styled-components";

import { breakpoints, colors, radius, spacing } from "@design/tokens";
import type { MediaType } from "@enums/media";

const StyledSection = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.s250};
  scroll-margin-top: 90px;
`;

const StyledHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.s200};
  flex-wrap: wrap;
`;

const StyledTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 800;
  color: ${colors.textPrimary};
  display: inline-flex;
  align-items: center;
  gap: ${spacing.s100};
`;

const StyledCounter = styled.span`
  font-size: 0.9375rem;
  font-weight: 600;
  color: ${colors.textMuted};
`;

const StyledToolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.s150};
  flex-wrap: wrap;
`;

const StyledFilterGroup = styled.div`
  display: inline-flex;
  gap: 4px;
  padding: 4px;
  border-radius: ${radius.lg};
  background-color: ${colors.bgSecondary};
  border: 1px solid ${colors.borderSubtle};
`;

const StyledFilterButton = styled.button<{ $active: boolean }>`
  padding: 7px 14px;
  border-radius: ${radius.md};
  border: none;
  font-size: 0.8125rem;
  font-weight: 600;
  cursor: pointer;
  background-color: ${({ $active }) =>
    $active ? colors.accentPrimary : "transparent"};
  color: ${({ $active }) =>
    $active ? colors.accentTextOn : colors.textSecondary};
  transition:
    background-color 0.15s ease,
    color 0.15s ease;
`;

const StyledSortSelect = styled.select`
  padding: 8px 12px;
  border-radius: ${radius.md};
  border: 1px solid ${colors.borderStrong};
  background-color: ${colors.bgSecondary};
  color: ${colors.textPrimary};
  font-size: 0.8125rem;
  font-weight: 600;
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: ${colors.accentPrimary};
  }
`;

const StyledGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: ${spacing.s200};

  @media (max-width: ${breakpoints.mobile}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: ${spacing.s150};
  }
`;

const StyledCard = styled.article`
  display: flex;
  flex-direction: column;
  border-radius: ${radius.lg};
  overflow: hidden;
  background-color: ${colors.bgSecondary};
  border: 1px solid ${colors.borderSubtle};
  transition:
    border-color 0.2s ease,
    transform 0.2s ease;

  &:hover {
    border-color: ${colors.borderStrong};
    transform: translateY(-2px);
  }
`;

const StyledPosterBox = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 2 / 3;
  background-color: ${colors.bgSurface};
  overflow: hidden;
`;

const StyledPosterImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`;

const StyledPosterFallback = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: ${colors.textMuted};
  font-size: 0.8125rem;
`;

const StyledPosterBadges = styled.div`
  position: absolute;
  top: ${spacing.s100};
  left: ${spacing.s100};
  right: ${spacing.s100};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  pointer-events: none;
`;

const StyledTypeBadge = styled.span<{ $mediaType: MediaType }>`
  padding: 3px 7px;
  border-radius: ${radius.sm};
  font-size: 0.625rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  background-color: ${colors.posterBadgeBg};
  color: ${({ $mediaType }) =>
    $mediaType === "movie" ? "#7fffff" : "#e9d5ff"};
  border: 1px solid rgba(255, 255, 255, 0.14);
`;

const StyledScoreBadge = styled.span<{ $hasScore: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 3px 7px;
  border-radius: ${radius.sm};
  font-size: 0.6875rem;
  font-weight: 700;
  background-color: ${colors.posterBadgeBg};
  color: ${({ $hasScore }) => ($hasScore ? "#00ffff" : "#d4d4d8")};
  border: 1px solid
    ${({ $hasScore }) =>
      $hasScore ? "rgba(0, 255, 255, 0.42)" : "rgba(255, 255, 255, 0.14)"};
`;

const StyledBody = styled.div`
  padding: ${spacing.s150};
  display: flex;
  flex-direction: column;
  gap: ${spacing.s100};
  flex: 1;
  justify-content: space-between;
`;

const StyledInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const StyledCardTitle = styled.h3`
  font-size: 0.9375rem;
  font-weight: 700;
  line-height: 1.3;
  color: ${colors.textPrimary};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const StyledMetaLine = styled.span`
  font-size: 0.75rem;
  color: ${colors.textMuted};
`;

const StyledGenresRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
`;

const StyledGenreChip = styled.span`
  padding: 2px 7px;
  border-radius: ${radius.full};
  font-size: 0.6875rem;
  font-weight: 600;
  background-color: ${colors.bgSurface};
  color: ${colors.textSecondary};
`;

const StyledActions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const StyledActionBtn = styled.button<{ $variant?: "primary" | "danger" }>`
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 7px 10px;
  border-radius: ${radius.md};
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid
    ${({ $variant }) => {
      if ($variant === "primary") return colors.accentPrimary;
      if ($variant === "danger") return "rgba(239, 68, 68, 0.35)";
      return colors.borderStrong;
    }};
  background-color: ${({ $variant }) => {
    if ($variant === "primary") return colors.accentSoft;
    if ($variant === "danger") return colors.dangerSoft;
    return colors.bgSurface;
  }};
  color: ${({ $variant }) => {
    if ($variant === "primary") return colors.accentPrimary;
    if ($variant === "danger") return colors.dangerText;
    return colors.textPrimary;
  }};

  &:hover {
    opacity: 0.9;
  }
`;

export {
  StyledActionBtn,
  StyledActions,
  StyledBody,
  StyledCard,
  StyledCardTitle,
  StyledCounter,
  StyledFilterButton,
  StyledFilterGroup,
  StyledGenreChip,
  StyledGenresRow,
  StyledGrid,
  StyledHeader,
  StyledInfo,
  StyledMetaLine,
  StyledPosterBadges,
  StyledPosterBox,
  StyledPosterFallback,
  StyledPosterImg,
  StyledSection,
  StyledSortSelect,
  StyledTitle,
  StyledToolbar,
  StyledTypeBadge,
  StyledScoreBadge,
};
