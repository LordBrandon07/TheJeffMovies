import styled from "styled-components";

import { colors, radius, spacing } from "@design/tokens";

const StyledPage = styled.main`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${spacing.s300};
  background:
    radial-gradient(
      ellipse 70% 60% at 50% 0%,
      var(--color-accent-soft),
      transparent 70%
    ),
    ${colors.bgPrimary};
`;

const StyledCard = styled.section`
  width: 100%;
  max-width: 560px;
  display: flex;
  flex-direction: column;
  gap: ${spacing.s250};
  padding: ${spacing.s400};
  border-radius: ${radius.xl};
  background-color: ${colors.bgSecondary};
  border: 1px solid ${colors.borderStrong};
  box-shadow: ${colors.cardShadow};
`;

const StyledBrandRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.s150};

  img {
    width: 42px;
    height: 42px;
    object-fit: contain;
  }

  span {
    font-family: "Plus Jakarta Sans", sans-serif;
    font-size: 1.5rem;
    font-weight: 800;
    color: ${colors.textPrimary};
  }
`;

const StyledAccent = styled.em`
  font-style: normal;
  color: ${colors.accentPrimary};
`;

const StyledTitle = styled.h1`
  font-size: 1.375rem;
  font-weight: 700;
  color: ${colors.textPrimary};
`;

const StyledDescription = styled.p`
  font-size: 0.9375rem;
  line-height: 1.6;
  color: ${colors.textSecondary};
`;

const StyledSteps = styled.ol`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: ${spacing.s100};
  padding: ${spacing.s200};
  border-radius: ${radius.lg};
  background-color: ${colors.bgSurface};
  border: 1px solid ${colors.borderSubtle};
  font-size: 0.875rem;
  color: ${colors.textPrimary};
`;

export {
  StyledAccent,
  StyledBrandRow,
  StyledCard,
  StyledDescription,
  StyledPage,
  StyledSteps,
  StyledTitle,
};
