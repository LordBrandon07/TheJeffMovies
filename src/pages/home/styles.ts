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
  border: 1px solid ${colors.borderSubtle};
  background:
    radial-gradient(
      ellipse 70% 80% at 88% 12%,
      var(--color-accent-soft),
      transparent 65%
    ),
    linear-gradient(160deg, ${colors.bgSecondary} 0%, ${colors.bgSurface} 100%);

  @media (max-width: ${breakpoints.mobile}) {
    padding: ${spacing.s300} ${spacing.s200};
  }
`;

const StyledEyebrow = styled.span`
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: ${colors.accentPrimary};
`;

const StyledHeroTitle = styled.h1`
  font-size: clamp(2rem, 3.8vw, 3.1rem);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.03em;
  max-width: 780px;
  color: ${colors.textPrimary};
`;

const StyledHeroSubtitle = styled.p`
  font-size: 1rem;
  line-height: 1.6;
  max-width: 660px;
  color: ${colors.textSecondary};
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
    background-color: rgba(255, 255, 255, 0.08);
  }
`;

export {
  StyledErrorBanner,
  StyledEyebrow,
  StyledHero,
  StyledHeroSubtitle,
  StyledHeroTitle,
  StyledHome,
  StyledRetryButton,
};
