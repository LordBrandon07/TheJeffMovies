import styled from "styled-components";

import { breakpoints, colors, radius, spacing } from "@design/tokens";

const StyledHome = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.s500};
`;

const StyledHero = styled.section`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: ${spacing.s250};
  padding: ${spacing.s500} ${spacing.s400};
  border-radius: ${radius.xl};
  border: 1px solid ${colors.borderStrong};
  background:
    radial-gradient(
      circle at top right,
      rgba(245, 179, 1, 0.16),
      transparent 55%
    ),
    linear-gradient(145deg, ${colors.bgSecondary} 0%, ${colors.bgSurface} 100%);

  @media (max-width: ${breakpoints.mobile}) {
    padding: ${spacing.s300} ${spacing.s200};
  }
`;

const StyledEyebrow = styled.span`
  font-size: 0.8125rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${colors.accentPrimary};
`;

const StyledHeroTitle = styled.h1`
  font-size: clamp(1.75rem, 3.4vw, 2.75rem);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -0.02em;
  max-width: 780px;
  color: ${colors.textPrimary};
`;

const StyledHeroSubtitle = styled.p`
  font-size: 1rem;
  line-height: 1.55;
  max-width: 680px;
  color: ${colors.textSecondary};
`;

const StyledProfileNotice = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.s200};
  flex-wrap: wrap;
  padding: ${spacing.s200} ${spacing.s250};
  border-radius: ${radius.lg};
  background-color: ${colors.bgSecondary};
  border: 1px solid ${colors.borderStrong};
`;

const StyledNoticeText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  strong {
    font-size: 1rem;
    color: ${colors.textPrimary};
  }

  span {
    font-size: 0.875rem;
    color: ${colors.textMuted};
  }
`;

const StyledNoticeButton = styled.button`
  padding: ${spacing.s100} ${spacing.s250};
  border-radius: ${radius.md};
  border: none;
  background-color: ${colors.accentPrimary};
  color: ${colors.accentTextOn};
  font-weight: 700;
  font-size: 0.9375rem;
  cursor: pointer;

  &:hover {
    background-color: ${colors.accentHover};
  }
`;

const StyledErrorBanner = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.s200};
  flex-wrap: wrap;
  padding: ${spacing.s200} ${spacing.s250};
  border-radius: ${radius.lg};
  background-color: ${colors.dangerSoft};
  border: 1px solid rgba(239, 68, 68, 0.35);
  color: ${colors.dangerText};
`;

const StyledRetryButton = styled.button`
  padding: ${spacing.s100} ${spacing.s200};
  border-radius: ${radius.md};
  border: 1px solid ${colors.borderStrong};
  background-color: transparent;
  color: ${colors.dangerText};
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }
`;

export {
  StyledErrorBanner,
  StyledEyebrow,
  StyledHero,
  StyledHeroSubtitle,
  StyledHeroTitle,
  StyledHome,
  StyledNoticeButton,
  StyledNoticeText,
  StyledProfileNotice,
  StyledRetryButton,
};
