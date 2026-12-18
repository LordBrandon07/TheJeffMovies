import styled from "styled-components";

import { breakpoints, colors, radius, spacing } from "@design/tokens";
import type { MediaType } from "@enums/media";

const StyledDetail = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.s400};
`;

const StyledBackButton = styled.button`
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: ${spacing.s075};
  padding: ${spacing.s075} ${spacing.s150};
  border-radius: ${radius.md};
  border: 1px solid ${colors.borderStrong};
  background-color: ${colors.bgSecondary};
  color: ${colors.textSecondary};
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    color: ${colors.textPrimary};
    border-color: ${colors.accentPrimary};
  }
`;

const StyledHeroBanner = styled.section<{ $backdropUrl: string | null }>`
  position: relative;
  border-radius: ${radius.xl};
  overflow: hidden;
  border: 1px solid ${colors.borderStrong};
  background-color: ${colors.bgSecondary};
  background-image: ${({ $backdropUrl }) =>
    $backdropUrl
      ? `linear-gradient(to right, ${colors.heroOverlayStart} 25%, ${colors.heroOverlayMid} 65%, ${colors.heroOverlayEnd} 100%), url(${$backdropUrl})`
      : `linear-gradient(135deg, ${colors.bgSecondary} 0%, ${colors.bgSurface} 100%)`};
  background-size: cover;
  background-position: center;
  padding: ${spacing.s400};

  @media (max-width: ${breakpoints.mobile}) {
    padding: ${spacing.s250};
  }
`;

const StyledHeroGrid = styled.div`
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
  gap: ${spacing.s400};
  align-items: start;

  @media (max-width: ${breakpoints.tablet}) {
    grid-template-columns: 200px minmax(0, 1fr);
    gap: ${spacing.s300};
  }

  @media (max-width: ${breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

const StyledPoster = styled.img`
  width: 100%;
  aspect-ratio: 2 / 3;
  object-fit: cover;
  border-radius: ${radius.lg};
  border: 1px solid ${colors.borderStrong};
  box-shadow: ${colors.cardShadow};

  @media (max-width: ${breakpoints.mobile}) {
    max-width: 220px;
  }
`;

const StyledPosterFallback = styled.div`
  width: 100%;
  aspect-ratio: 2 / 3;
  border-radius: ${radius.lg};
  border: 1px solid ${colors.borderStrong};
  background-color: ${colors.bgSurface};
  color: ${colors.textMuted};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${spacing.s100};

  @media (max-width: ${breakpoints.mobile}) {
    max-width: 220px;
  }
`;

const StyledMainInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.s200};
`;

const StyledBadgesRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.s100};
  flex-wrap: wrap;
`;

const StyledTypeBadge = styled.span<{ $mediaType: MediaType }>`
  padding: 4px 10px;
  border-radius: ${radius.sm};
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  background-color: ${({ $mediaType }) =>
    $mediaType === "movie" ? colors.movieBadgeBg : colors.tvBadgeBg};
  color: ${({ $mediaType }) =>
    $mediaType === "movie" ? colors.movieBadgeText : colors.tvBadgeText};
`;

const StyledGenreChip = styled.span`
  padding: 4px 10px;
  border-radius: ${radius.full};
  font-size: 0.75rem;
  font-weight: 600;
  background-color: ${colors.bgSurface};
  border: 1px solid ${colors.borderSubtle};
  color: ${colors.textSecondary};
`;

const StyledTitle = styled.h1`
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  font-weight: 800;
  line-height: 1.15;
  color: ${colors.textPrimary};
`;

const StyledOriginalTitle = styled.p`
  font-size: 0.9375rem;
  color: ${colors.textMuted};
`;

const StyledTagline = styled.p`
  font-size: 1rem;
  font-style: italic;
  color: ${colors.accentPrimary};
`;

const StyledFactsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.s200};
  font-size: 0.9375rem;
  color: ${colors.textSecondary};
`;

const StyledFactItem = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
`;

const StyledSynopsisBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.s075};

  h2 {
    font-size: 1.0625rem;
    font-weight: 700;
    color: ${colors.textPrimary};
  }

  p {
    font-size: 0.9375rem;
    line-height: 1.65;
    color: ${colors.textSecondary};
  }
`;

const StyledMetaGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: ${spacing.s150};
  padding-top: ${spacing.s150};
  border-top: 1px solid ${colors.borderSubtle};
`;

const StyledMetaItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;

  span {
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: ${colors.textMuted};
  }

  strong {
    font-size: 0.875rem;
    font-weight: 600;
    color: ${colors.textPrimary};
  }
`;

const StyledScoresGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${spacing.s250};

  @media (max-width: ${breakpoints.tablet}) {
    grid-template-columns: 1fr;
  }
`;

const StyledInteractionCard = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.s200};
  padding: ${spacing.s300};
  border-radius: ${radius.xl};
  background-color: ${colors.bgSecondary};
  border: 1px solid ${colors.borderStrong};
`;

const StyledGlobalCard = styled(StyledInteractionCard)`
  border-color: rgba(245, 179, 1, 0.45);
  background: linear-gradient(
    145deg,
    ${colors.accentSoft} 0%,
    ${colors.bgSecondary} 65%
  );
`;

const StyledInteractionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.s200};
  flex-wrap: wrap;
`;

const StyledInteractionTitle = styled.h2`
  font-size: 1.1875rem;
  font-weight: 700;
  color: ${colors.textPrimary};
`;

const StyledStatusPill = styled.span<{
  $tone: "rated" | "pending" | "unwatched";
}>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: ${radius.full};
  font-size: 0.8125rem;
  font-weight: 700;
  background-color: ${({ $tone }) => {
    if ($tone === "rated") return colors.successSoft;
    if ($tone === "pending") return colors.warningSoft;
    return colors.bgSurface;
  }};
  color: ${({ $tone }) => {
    if ($tone === "rated") return colors.successText;
    if ($tone === "pending") return colors.warningText;
    return colors.textMuted;
  }};
`;

const StyledScoreShowcase = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.s200};
  flex-wrap: wrap;
`;

const StyledBigScore = styled.div<{ $variant?: "global" | "personal" }>`
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  padding: ${spacing.s150} ${spacing.s250};
  border-radius: ${radius.lg};
  background-color: ${({ $variant }) =>
    $variant === "global" ? colors.accentSoft : colors.bgPrimary};
  border: 1px solid
    ${({ $variant }) =>
      $variant === "global" ? "rgba(245, 179, 1, 0.5)" : colors.borderStrong};

  strong {
    font-family: "Outfit", sans-serif;
    font-size: 2.25rem;
    font-weight: 800;
    color: ${({ $variant }) =>
      $variant === "global" ? colors.accentPrimary : colors.textPrimary};
  }

  span {
    font-size: 1rem;
    font-weight: 600;
    color: ${colors.textMuted};
  }
`;

const StyledScoreMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  strong {
    font-size: 0.9375rem;
    color: ${colors.textPrimary};
  }

  span {
    font-size: 0.875rem;
    color: ${colors.textMuted};
  }
`;

const StyledNoScoreText = styled.p`
  font-size: 1.0625rem;
  font-weight: 600;
  color: ${colors.textMuted};
`;

const StyledMutedCopy = styled.p`
  color: ${colors.textSecondary};
  font-size: 0.9375rem;
`;

const StyledActionsRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.s100};
  flex-wrap: wrap;
`;

const StyledPrimaryBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.s075};
  padding: ${spacing.s100} ${spacing.s250};
  border-radius: ${radius.md};
  border: none;
  background-color: ${colors.accentPrimary};
  color: ${colors.accentTextOn};
  font-weight: 700;
  font-size: 0.9375rem;
  cursor: pointer;

  &:hover:not(:disabled) {
    background-color: ${colors.accentHover};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const StyledSecondaryBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.s075};
  padding: ${spacing.s100} ${spacing.s200};
  border-radius: ${radius.md};
  border: 1px solid ${colors.borderStrong};
  background-color: ${colors.bgSurface};
  color: ${colors.textPrimary};
  font-weight: 600;
  font-size: 0.875rem;
  cursor: pointer;

  &:hover {
    border-color: ${colors.accentPrimary};
  }
`;

const StyledDangerBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.s075};
  padding: ${spacing.s100} ${spacing.s200};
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

const StyledSectionBlock = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.s200};
`;

const StyledSectionTitle = styled.h2`
  font-size: 1.375rem;
  font-weight: 700;
  color: ${colors.textPrimary};
`;

const StyledCommentForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${spacing.s100};
  padding: ${spacing.s200};
  border-radius: ${radius.lg};
  background-color: ${colors.bgSecondary};
  border: 1px solid ${colors.borderStrong};
`;

const StyledCommentTextarea = styled.textarea`
  width: 100%;
  min-height: 84px;
  resize: vertical;
  padding: ${spacing.s150};
  border-radius: ${radius.md};
  border: 1px solid ${colors.borderStrong};
  background-color: ${colors.bgPrimary};
  color: ${colors.textPrimary};
  font-size: 0.9375rem;
  line-height: 1.5;

  &:focus {
    outline: none;
    border-color: ${colors.accentPrimary};
  }
`;

const StyledCommentsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.s150};
`;

const StyledCommentCard = styled.article`
  display: flex;
  flex-direction: column;
  gap: ${spacing.s150};
  padding: ${spacing.s200};
  border-radius: ${radius.lg};
  background-color: ${colors.bgSecondary};
  border: 1px solid ${colors.borderSubtle};
`;

const StyledCommentHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.s150};
  flex-wrap: wrap;
`;

const StyledCommentAuthor = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.s150};

  div {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  strong {
    font-size: 0.9375rem;
    color: ${colors.textPrimary};
  }

  span {
    font-size: 0.75rem;
    color: ${colors.textMuted};
  }
`;

const StyledAuthorScorePill = styled.span<{
  $tone: "high" | "medium" | "low" | "none";
}>`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border-radius: ${radius.full};
  font-size: 0.8125rem;
  font-weight: 700;
  border: 1px solid ${colors.borderSubtle};
  background-color: ${({ $tone }) => {
    if ($tone === "high") return colors.successSoft;
    if ($tone === "medium") return colors.warningSoft;
    if ($tone === "low") return colors.dangerSoft;
    return colors.bgSurface;
  }};
  color: ${({ $tone }) => {
    if ($tone === "high") return colors.successText;
    if ($tone === "medium") return colors.warningText;
    if ($tone === "low") return colors.dangerText;
    return colors.textMuted;
  }};
`;

const StyledCommentText = styled.p`
  font-size: 0.9375rem;
  line-height: 1.55;
  color: ${colors.textSecondary};
  white-space: pre-wrap;
`;

const StyledTrailerWrapper = styled.div`
  position: relative;
  width: 100%;
  max-width: 820px;
  aspect-ratio: 16 / 9;
  border-radius: ${radius.lg};
  overflow: hidden;
  border: 1px solid ${colors.borderStrong};
  background-color: ${colors.bgSecondary};

  iframe {
    width: 100%;
    height: 100%;
    border: none;
  }
`;

const StyledCastRail = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(145px, 1fr));
  gap: ${spacing.s150};
`;

const StyledCastCard = styled.div`
  border-radius: ${radius.md};
  overflow: hidden;
  background-color: ${colors.bgSecondary};
  border: 1px solid ${colors.borderSubtle};
  display: flex;
  flex-direction: column;
`;

const StyledCastImg = styled.img`
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
`;

const StyledCastFallback = styled.div`
  width: 100%;
  aspect-ratio: 3 / 4;
  background-color: ${colors.bgSurface};
  color: ${colors.textMuted};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: 700;
`;

const StyledCastInfo = styled.div`
  padding: ${spacing.s100};
  display: flex;
  flex-direction: column;
  gap: 2px;

  strong {
    font-size: 0.875rem;
    color: ${colors.textPrimary};
  }

  span {
    font-size: 0.75rem;
    color: ${colors.textMuted};
  }
`;

const StyledErrorBox = styled.div`
  padding: ${spacing.s300};
  border-radius: ${radius.lg};
  background-color: ${colors.dangerSoft};
  border: 1px solid rgba(239, 68, 68, 0.35);
  color: ${colors.dangerText};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.s200};
  flex-wrap: wrap;
`;

export {
  StyledActionsRow,
  StyledAuthorScorePill,
  StyledBackButton,
  StyledBadgesRow,
  StyledBigScore,
  StyledCastCard,
  StyledCastFallback,
  StyledCastImg,
  StyledCastInfo,
  StyledCastRail,
  StyledCommentAuthor,
  StyledCommentCard,
  StyledCommentForm,
  StyledCommentHeader,
  StyledCommentText,
  StyledCommentTextarea,
  StyledCommentsList,
  StyledDangerBtn,
  StyledDetail,
  StyledErrorBox,
  StyledFactItem,
  StyledFactsRow,
  StyledGenreChip,
  StyledGlobalCard,
  StyledHeroBanner,
  StyledHeroGrid,
  StyledInteractionCard,
  StyledInteractionHeader,
  StyledInteractionTitle,
  StyledMainInfo,
  StyledMetaGrid,
  StyledMetaItem,
  StyledMutedCopy,
  StyledNoScoreText,
  StyledOriginalTitle,
  StyledPoster,
  StyledPosterFallback,
  StyledPrimaryBtn,
  StyledScoreMeta,
  StyledScoreShowcase,
  StyledScoresGrid,
  StyledSecondaryBtn,
  StyledSectionBlock,
  StyledSectionTitle,
  StyledStatusPill,
  StyledSynopsisBlock,
  StyledTagline,
  StyledTitle,
  StyledTrailerWrapper,
  StyledTypeBadge,
};
