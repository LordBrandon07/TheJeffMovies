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
      ? `linear-gradient(to right, rgba(11, 14, 20, 0.96) 25%, rgba(11, 14, 20, 0.82) 65%, rgba(11, 14, 20, 0.92) 100%), url(${$backdropUrl})`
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
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.55);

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
  background-color: rgba(255, 255, 255, 0.08);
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

const StyledInteractionCard = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.s200};
  padding: ${spacing.s300};
  border-radius: ${radius.xl};
  background-color: ${colors.bgSecondary};
  border: 1px solid ${colors.borderStrong};
`;

const StyledInteractionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.s200};
  flex-wrap: wrap;
`;

const StyledInteractionTitle = styled.h2`
  font-size: 1.25rem;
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
    if ($tone === "rated") return colors.success;
    if ($tone === "pending") return colors.warning;
    return colors.textMuted;
  }};
`;

const StyledScoreShowcase = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.s250};
  flex-wrap: wrap;
`;

const StyledBigScore = styled.div`
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
  padding: ${spacing.s150} ${spacing.s250};
  border-radius: ${radius.lg};
  background-color: ${colors.accentSoft};
  border: 1px solid rgba(245, 179, 1, 0.4);

  strong {
    font-family: "Outfit", sans-serif;
    font-size: 2rem;
    font-weight: 800;
    color: ${colors.accentPrimary};
  }

  span {
    font-size: 1rem;
    font-weight: 600;
    color: ${colors.textMuted};
  }
`;

const StyledCommentBox = styled.div`
  padding: ${spacing.s200};
  border-radius: ${radius.md};
  background-color: ${colors.bgPrimary};
  border: 1px solid ${colors.borderSubtle};

  span {
    display: block;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: ${colors.textMuted};
    margin-bottom: 6px;
  }

  p {
    font-size: 0.9375rem;
    line-height: 1.55;
    color: ${colors.textSecondary};
  }
`;

const StyledActionsRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.s150};
  flex-wrap: wrap;
`;

const StyledPrimaryBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.s100};
  padding: ${spacing.s150} ${spacing.s300};
  border-radius: ${radius.md};
  border: none;
  background-color: ${colors.accentPrimary};
  color: ${colors.bgPrimary};
  font-weight: 700;
  font-size: 0.9375rem;
  cursor: pointer;

  &:hover {
    background-color: ${colors.accentHover};
  }
`;

const StyledSecondaryBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.s075};
  padding: ${spacing.s150} ${spacing.s200};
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
  padding: ${spacing.s150} ${spacing.s200};
  border-radius: ${radius.md};
  border: 1px solid rgba(239, 68, 68, 0.35);
  background-color: ${colors.dangerSoft};
  color: #fca5a5;
  font-weight: 600;
  font-size: 0.875rem;
  cursor: pointer;

  &:hover {
    background-color: rgba(239, 68, 68, 0.25);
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
  color: #fecaca;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.s200};
  flex-wrap: wrap;
`;

export {
  StyledActionsRow,
  StyledBackButton,
  StyledBadgesRow,
  StyledBigScore,
  StyledCastCard,
  StyledCastFallback,
  StyledCastImg,
  StyledCastInfo,
  StyledCastRail,
  StyledCommentBox,
  StyledDangerBtn,
  StyledDetail,
  StyledErrorBox,
  StyledFactItem,
  StyledFactsRow,
  StyledGenreChip,
  StyledHeroBanner,
  StyledHeroGrid,
  StyledInteractionCard,
  StyledInteractionHeader,
  StyledInteractionTitle,
  StyledMainInfo,
  StyledMetaGrid,
  StyledMetaItem,
  StyledOriginalTitle,
  StyledPoster,
  StyledPosterFallback,
  StyledPrimaryBtn,
  StyledScoreShowcase,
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
