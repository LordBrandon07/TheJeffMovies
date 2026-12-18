import styled from "styled-components";

import { breakpoints, colors, radius, spacing } from "@design/tokens";
import type { MediaType } from "@enums/media";

const StyledRanking = styled.div`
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

const StyledToolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.s150};
  flex-wrap: wrap;
`;

const StyledToggleGroup = styled.div`
  display: inline-flex;
  gap: ${spacing.s050};
  padding: 4px;
  border-radius: ${radius.lg};
  background-color: ${colors.bgSecondary};
  border: 1px solid ${colors.borderSubtle};
`;

const StyledToggleButton = styled.button<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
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

const StyledPendingNotice = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.s150};
  flex-wrap: wrap;
  padding: ${spacing.s150} ${spacing.s200};
  border-radius: ${radius.lg};
  background-color: ${colors.warningSoft};
  border: 1px solid rgba(245, 158, 11, 0.35);
  color: ${colors.warningText};
  font-size: 0.875rem;
`;

const StyledPendingLink = styled.button`
  padding: 6px 12px;
  border-radius: ${radius.md};
  border: 1px solid ${colors.warning};
  background-color: transparent;
  color: ${colors.warningText};
  font-weight: 600;
  font-size: 0.8125rem;
  cursor: pointer;
`;

const StyledLeaderboard = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.s150};
`;

const StyledRankRow = styled.article`
  display: grid;
  grid-template-columns: 56px 72px minmax(0, 1fr) auto;
  gap: ${spacing.s200};
  align-items: center;
  padding: ${spacing.s200};
  border-radius: ${radius.lg};
  background-color: ${colors.bgSecondary};
  border: 1px solid ${colors.borderSubtle};

  @media (max-width: ${breakpoints.mobile}) {
    grid-template-columns: 40px 58px minmax(0, 1fr);
    gap: ${spacing.s150};
  }
`;

const StyledPosition = styled.div<{ $isTopThree: boolean }>`
  font-family: "Outfit", sans-serif;
  font-size: 1.5rem;
  font-weight: 800;
  text-align: center;
  color: ${({ $isTopThree }) =>
    $isTopThree ? colors.accentPrimary : colors.textMuted};
`;

const StyledPoster = styled.img`
  width: 72px;
  height: 108px;
  object-fit: cover;
  border-radius: ${radius.md};
  background-color: ${colors.bgSurface};

  @media (max-width: ${breakpoints.mobile}) {
    width: 58px;
    height: 87px;
  }
`;

const StyledPosterFallback = styled.div`
  width: 72px;
  height: 108px;
  border-radius: ${radius.md};
  background-color: ${colors.bgSurface};
  color: ${colors.textMuted};
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: ${breakpoints.mobile}) {
    width: 58px;
    height: 87px;
  }
`;

const StyledInfoCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
`;

const StyledMetaTop = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.s100};
  flex-wrap: wrap;
`;

const StyledTypeBadge = styled.span<{ $mediaType: MediaType }>`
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

const StyledYear = styled.span`
  font-size: 0.75rem;
  color: ${colors.textMuted};
`;

const StyledYourBadge = styled.span`
  padding: 2px 8px;
  border-radius: ${radius.full};
  font-size: 0.72rem;
  font-weight: 700;
  background-color: ${colors.accentSoft};
  color: ${colors.accentPrimary};
`;

const StyledTitle = styled.h3`
  font-size: 1.0625rem;
  font-weight: 700;
  color: ${colors.textPrimary};
`;

const StyledComment = styled.p`
  font-size: 0.875rem;
  color: ${colors.textSecondary};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const StyledScoreBarTrack = styled.div`
  width: 100%;
  max-width: 240px;
  height: 6px;
  border-radius: ${radius.full};
  background-color: ${colors.scoreBarBg};
  overflow: hidden;
`;

const StyledScoreBarFill = styled.div<{
  $percent: number;
  $tone: "high" | "medium" | "low";
}>`
  height: 100%;
  width: ${({ $percent }) => `${$percent}%`};
  border-radius: ${radius.full};
  background-color: ${({ $tone }) => {
    if ($tone === "high") return colors.success;
    if ($tone === "medium") return colors.accentPrimary;
    return colors.danger;
  }};
`;

const StyledScoreCol = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: ${spacing.s075};

  @media (max-width: ${breakpoints.mobile}) {
    grid-column: 1 / -1;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`;

const StyledScoreBox = styled.div<{ $tone: "high" | "medium" | "low" }>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: ${spacing.s100} ${spacing.s150};
  border-radius: ${radius.md};
  font-family: "Outfit", sans-serif;
  font-weight: 800;
  font-size: 1.25rem;
  background-color: ${({ $tone }) => {
    if ($tone === "high") return colors.successSoft;
    if ($tone === "medium") return colors.accentSoft;
    return colors.dangerSoft;
  }};
  color: ${({ $tone }) => {
    if ($tone === "high") return colors.successText;
    if ($tone === "medium") return colors.accentPrimary;
    return colors.dangerText;
  }};
`;

const StyledCountLabel = styled.span`
  font-size: 0.75rem;
  font-weight: 600;
  color: ${colors.textMuted};
`;

const StyledEditBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 6px 10px;
  border-radius: ${radius.sm};
  border: 1px solid ${colors.borderStrong};
  background-color: ${colors.bgSurface};
  color: ${colors.textSecondary};
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    color: ${colors.textPrimary};
    border-color: ${colors.accentPrimary};
  }
`;

export {
  StyledComment,
  StyledCountLabel,
  StyledEditBtn,
  StyledHeader,
  StyledInfoCol,
  StyledLeaderboard,
  StyledMetaTop,
  StyledPendingLink,
  StyledPendingNotice,
  StyledPosition,
  StyledPoster,
  StyledPosterFallback,
  StyledRankRow,
  StyledRanking,
  StyledScoreBarFill,
  StyledScoreBarTrack,
  StyledScoreBox,
  StyledScoreCol,
  StyledTitle,
  StyledToggleButton,
  StyledToggleGroup,
  StyledToolbar,
  StyledTypeBadge,
  StyledYear,
  StyledYourBadge,
};
