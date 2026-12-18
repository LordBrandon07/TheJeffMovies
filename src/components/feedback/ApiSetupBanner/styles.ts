import styled from "styled-components";

import { colors, radius, spacing } from "@design/tokens";

const StyledBanner = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.s150};
  padding: ${spacing.s300};
  border-radius: ${radius.lg};
  border: 1px solid rgba(245, 179, 1, 0.35);
  background: linear-gradient(
    135deg,
    rgba(245, 179, 1, 0.1) 0%,
    ${colors.bgSecondary} 75%
  );
`;

const StyledHeader = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.s150};
  color: ${colors.accentPrimary};
`;

const StyledTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 700;
  color: ${colors.textPrimary};
`;

const StyledDescription = styled.p`
  font-size: 0.9375rem;
  line-height: 1.5;
  color: ${colors.textSecondary};
`;

const StyledSteps = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: ${spacing.s075};
  padding: ${spacing.s150};
  border-radius: ${radius.md};
  background-color: ${colors.bgPrimary};
  border: 1px solid ${colors.borderSubtle};
  font-size: 0.875rem;
  color: ${colors.textSecondary};
`;

const StyledNote = styled.p`
  font-size: 0.875rem;
  color: ${colors.textMuted};
`;

export {
  StyledBanner,
  StyledDescription,
  StyledHeader,
  StyledNote,
  StyledSteps,
  StyledTitle,
};
