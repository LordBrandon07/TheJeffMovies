import { Link } from "react-router-dom";
import styled from "styled-components";

import { colors, radius, spacing } from "@design/tokens";
import type { MediaType } from "@enums/media";

const StyledCard = styled(Link)`
  display: flex;
  flex-direction: column;
  gap: ${spacing.s100};
  transition: transform 0.22s ease;

  &:hover {
    transform: translateY(-4px);
  }
`;

const StyledPosterBox = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 2 / 3;
  border-radius: ${radius.md};
  background: linear-gradient(160deg, ${colors.bgSurface}, ${colors.bgPrimary});
  border: 1px solid ${colors.borderSubtle};
  overflow: hidden;
  transition:
    border-color 0.22s ease,
    box-shadow 0.22s ease;

  ${StyledCard}:hover & {
    border-color: ${colors.accentPrimary};
    box-shadow: ${colors.cardShadow};
  }
`;

const StyledPosterImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.4s ease;

  ${StyledCard}:hover & {
    transform: scale(1.04);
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
  padding: 3px 7px;
  border-radius: ${radius.sm};
  font-size: 0.625rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  backdrop-filter: blur(8px);
  background-color: ${colors.posterBadgeBg};
  color: ${({ $mediaType }) =>
    $mediaType === "movie" ? "#7fffff" : "#e9d5ff"};
  border: 1px solid rgba(255, 255, 255, 0.14);
`;

const StyledGlobalScoreBadge = styled.span<{ $hasScore: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 7px;
  border-radius: ${radius.sm};
  font-size: 0.6875rem;
  font-weight: 700;
  backdrop-filter: blur(8px);
  background-color: ${colors.posterBadgeBg};
  color: ${({ $hasScore }) => ($hasScore ? "#00ffff" : "#d4d4d8")};
  border: 1px solid
    ${({ $hasScore }) =>
      $hasScore ? "rgba(0, 255, 255, 0.42)" : "rgba(255, 255, 255, 0.14)"};
`;

const StyledBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 0 2px;
`;

const StyledTitle = styled.h3`
  font-size: 0.9375rem;
  font-weight: 600;
  line-height: 1.3;
  color: ${colors.textPrimary};
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const StyledMetaRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.s075};
  font-size: 0.75rem;
  color: ${colors.textMuted};
`;

const StyledStatusLabel = styled.span<{ $tone: "rated" | "pending" | "none" }>`
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  color: ${({ $tone }) => {
    if ($tone === "rated") return colors.accentPrimary;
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
