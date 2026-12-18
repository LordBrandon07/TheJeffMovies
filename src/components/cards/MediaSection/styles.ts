import { Link } from "react-router-dom";
import styled from "styled-components";

import { colors, spacing } from "@design/tokens";

const StyledSection = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.s200};
`;

const StyledHeader = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: ${spacing.s200};
  flex-wrap: wrap;
`;

const StyledTitleGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.s050};
`;

const StyledTitle = styled.h2`
  font-size: 1.375rem;
  font-weight: 700;
  color: ${colors.textPrimary};
  display: flex;
  align-items: center;
  gap: ${spacing.s100};

  &::before {
    content: "";
    width: 4px;
    height: 22px;
    border-radius: 2px;
    background-color: ${colors.accentPrimary};
    display: inline-block;
  }
`;

const StyledSubtitle = styled.p`
  font-size: 0.875rem;
  color: ${colors.textMuted};
`;

const StyledActionLink = styled(Link)`
  font-size: 0.875rem;
  font-weight: 600;
  color: ${colors.accentPrimary};
  display: inline-flex;
  align-items: center;
  gap: 4px;

  &:hover {
    color: ${colors.accentHover};
    text-decoration: underline;
  }
`;

export {
  StyledActionLink,
  StyledHeader,
  StyledSection,
  StyledSubtitle,
  StyledTitle,
  StyledTitleGroup,
};
