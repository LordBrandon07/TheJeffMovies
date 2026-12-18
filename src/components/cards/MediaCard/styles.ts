import { Link } from "react-router-dom";
import styled from "styled-components";

import { colors, radius, spacing } from "@design/tokens";
import type { MediaType } from "@enums/media";

const StyledCard = styled(Link)`
  display: flex;
  flex-direction: column;
  border-radius: ${radius.lg};
  overflow: hidden;
  background-color: ${colors.bgSecondary};
  border: 1px solid ${colors.borderSubtle};
  transition:
    transform 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    background-color 0.25s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: ${colors.borderStrong};
    box-shadow: ${colors.cardShadow};
  }
`;

const StyledPosterBox = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 2 / 3;
  background: linear-gradient(160deg, ${colors.bgSurface}, ${colors.bgPrimary});
  overflow: hidden;
`;

const StyledPosterImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.35s ease;

  ${StyledCard}:hover & {
    transform: scale(1.03);
  }
`;

const StyledPosterFallback = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${spacing.s100};
  padding: ${spacing.s200};
  text-align: center;
  color: ${colors.textMuted};
  font-size: 0.8125rem;
`;

const StyledTopBadges = styled.div`
  position: absolute;
  top: ${spacing.s100};
  left: ${spacing.s100};
  right: ${spacing.s100};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.s050};
  pointer-events: none;
`;

const StyledTypeBadge = styled.span<{ $mediaType: MediaType }>`
  padding: 3px 8px;
  border-radius: ${radius.sm};
  font-size: 0.6875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  backdrop-filter: blur(8px);
  background-color: ${({ $mediaType }) =>
    $mediaType === "movie" ? colors.movieBadgeBg : colors.tvBadgeBg};
  color: ${({ $mediaType }) =>
    $mediaType === "movie" ? colors.movieBadgeText : colors.tvBadgeText};
  border: 1px solid rgba(255, 255, 255, 0.14);
`;

const StyledGlobalScoreBadge = styled.span<{ $hasScore: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  border-radius: ${radius.sm};
  font-size: 0.72rem;
  font-weight: 700;
  backdrop-filter: blur(8px);
  background-color: ${colors.posterBadgeBg};
  color: ${({ $hasScore }) => ($hasScore ? "#f5b301" : "#e2e8f0")};
  border: 1px solid
    ${({ $hasScore }) =>
      $hasScore ? "rgba(245, 179, 1, 0.45)" : "rgba(255, 255, 255, 0.18)"};
`;

const StyledBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.s050};
  padding: ${spacing.s150};
  flex: 1;
  justify-content: space-between;
`;

const StyledTitle = styled.h3`
  font-size: 0.9375rem;
  font-weight: 600;
  line-height: 1.3;
  color: ${colors.textPrimary};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const StyledMetaRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.s075};
  margin-top: ${spacing.s050};
  font-size: 0.75rem;
  color: ${colors.textMuted};
`;

const StyledStatusLabel = styled.span<{ $tone: "rated" | "pending" | "none" }>`
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: ${({ $tone }) => {
    if ($tone === "rated") return colors.successText;
    if ($tone === "pending") return colors.warningText;
    return colors.textMuted;
  }};
`;

export {
  StyledBody,
  StyledCard,
  StyledGlobalScoreBadge,
  StyledMetaRow,
  StyledPosterBox,
  StyledPosterFallback,
  StyledPosterImg,
  StyledStatusLabel,
  StyledTitle,
  StyledTopBadges,
  StyledTypeBadge,
};
