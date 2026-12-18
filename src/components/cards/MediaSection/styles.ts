import { Link } from "react-router-dom";
import styled from "styled-components";

import { breakpoints, colors, radius, spacing } from "@design/tokens";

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
  gap: 4px;
`;

const StyledTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: ${colors.textPrimary};
`;

const StyledSubtitle = styled.p`
  font-size: 0.875rem;
  color: ${colors.textMuted};
`;

const StyledHeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.s150};
`;

const StyledActionLink = styled(Link)`
  font-size: 0.8125rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: ${colors.textSecondary};
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transition: color 0.15s ease;

  &:hover {
    color: ${colors.accentPrimary};
  }
`;

const StyledArrowGroup = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;

  @media (max-width: ${breakpoints.mobile}) {
    display: none;
  }
`;

const StyledArrowButton = styled.button`
  width: 32px;
  height: 32px;
  border-radius: ${radius.full};
  border: 1px solid ${colors.borderStrong};
  background-color: ${colors.bgSecondary};
  color: ${colors.textPrimary};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition:
    border-color 0.15s ease,
    color 0.15s ease,
    background-color 0.15s ease;

  &:hover {
    border-color: ${colors.accentPrimary};
    color: ${colors.accentPrimary};
    background-color: ${colors.accentSoft};
  }
`;

const StyledCarouselRow = styled.div`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: calc((100% - 4 * 16px) / 5);
  gap: ${spacing.s200};
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
  padding-bottom: ${spacing.s100};
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }

  & > * {
    scroll-snap-align: start;
  }

  @media (max-width: ${breakpoints.desktop}) {
    grid-auto-columns: calc((100% - 3 * 16px) / 4);
  }

  @media (max-width: ${breakpoints.tablet}) {
    grid-auto-columns: calc((100% - 2 * 14px) / 3);
    gap: ${spacing.s150};
  }

  @media (max-width: ${breakpoints.mobile}) {
    grid-auto-columns: 44%;
    gap: ${spacing.s150};
  }
`;

export {
  StyledActionLink,
  StyledArrowButton,
  StyledArrowGroup,
  StyledCarouselRow,
  StyledHeader,
  StyledHeaderActions,
  StyledSection,
  StyledSubtitle,
  StyledTitle,
  StyledTitleGroup,
};
