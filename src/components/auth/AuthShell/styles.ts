import styled from "styled-components";

import { breakpoints, colors, radius, spacing } from "@design/tokens";

const StyledPage = styled.div`
  min-height: 100vh;
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  background-color: ${colors.bgPrimary};

  @media (max-width: ${breakpoints.tablet}) {
    grid-template-columns: 1fr;
  }
`;

const StyledBrandPanel = styled.section`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: ${spacing.s500};
  border-right: 1px solid ${colors.borderSubtle};
  background:
    radial-gradient(
      ellipse 80% 70% at 20% 20%,
      var(--color-accent-soft),
      transparent 70%
    ),
    ${colors.bgSecondary};

  @media (max-width: ${breakpoints.tablet}) {
    padding: ${spacing.s300} ${spacing.s250};
    border-right: none;
    border-bottom: 1px solid ${colors.borderSubtle};
    gap: ${spacing.s200};
  }
`;

const StyledTopRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const StyledBrand = styled.div`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.s150};

  img {
    width: 40px;
    height: 40px;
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

const StyledThemeToggle = styled.button`
  width: 38px;
  height: 38px;
  border-radius: ${radius.full};
  border: 1px solid ${colors.borderStrong};
  background-color: ${colors.bgSurface};
  color: ${colors.textPrimary};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  &:hover {
    border-color: ${colors.accentPrimary};
    color: ${colors.accentPrimary};
  }
`;

const StyledBrandCopy = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.s150};
  max-width: 480px;

  h1 {
    font-size: clamp(2rem, 3.2vw, 2.75rem);
    font-weight: 800;
    line-height: 1.1;
    color: ${colors.textPrimary};
  }

  p {
    font-size: 1rem;
    line-height: 1.6;
    color: ${colors.textSecondary};
  }
`;

const StyledFooterNote = styled.span`
  font-size: 0.75rem;
  color: ${colors.textMuted};
`;

const StyledFormPanel = styled.main`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${spacing.s400} ${spacing.s300};
  gap: ${spacing.s200};

  @media (max-width: ${breakpoints.mobile}) {
    padding: ${spacing.s300} ${spacing.s150};
  }
`;

const StyledFormHeading = styled.div`
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-width: 400px;

  h2 {
    font-size: 1.5rem;
    font-weight: 700;
    color: ${colors.textPrimary};
  }

  p {
    font-size: 0.875rem;
    color: ${colors.textMuted};
  }
`;

export {
  StyledAccent,
  StyledBrand,
  StyledBrandCopy,
  StyledBrandPanel,
  StyledFooterNote,
  StyledFormHeading,
  StyledFormPanel,
  StyledPage,
  StyledThemeToggle,
  StyledTopRow,
};
