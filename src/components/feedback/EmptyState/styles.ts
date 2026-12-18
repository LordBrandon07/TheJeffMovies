import styled from "styled-components";

import { colors, radius, spacing } from "@design/tokens";

const StyledEmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: ${spacing.s150};
  padding: ${spacing.s500} ${spacing.s300};
  border-radius: ${radius.lg};
  border: 1px dashed ${colors.borderStrong};
  background-color: ${colors.bgSecondary};
`;

const StyledIconCircle = styled.div`
  width: 52px;
  height: 52px;
  border-radius: ${radius.full};
  background-color: ${colors.accentSoft};
  color: ${colors.accentPrimary};
  display: flex;
  align-items: center;
  justify-content: center;
`;

const StyledTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 700;
  color: ${colors.textPrimary};
`;

const StyledDescription = styled.p`
  max-width: 460px;
  font-size: 0.9375rem;
  line-height: 1.5;
  color: ${colors.textMuted};
`;

const StyledActionButton = styled.button`
  margin-top: ${spacing.s050};
  padding: ${spacing.s100} ${spacing.s250};
  border-radius: ${radius.md};
  border: none;
  background-color: ${colors.accentPrimary};
  color: ${colors.accentTextOn};
  font-weight: 600;
  font-size: 0.9375rem;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    transform 0.15s ease;

  &:hover {
    background-color: ${colors.accentHover};
    transform: translateY(-1px);
  }
`;

export {
  StyledActionButton,
  StyledDescription,
  StyledEmptyState,
  StyledIconCircle,
  StyledTitle,
};
