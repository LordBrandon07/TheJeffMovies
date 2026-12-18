import styled, { keyframes } from "styled-components";

import { breakpoints, colors, radius, spacing } from "@design/tokens";

const pulse = keyframes`
  0% { opacity: 0.45; }
  50% { opacity: 0.85; }
  100% { opacity: 0.45; }
`;

const StyledGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: ${spacing.s200};

  @media (max-width: ${breakpoints.desktop}) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  @media (max-width: ${breakpoints.tablet}) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  @media (max-width: ${breakpoints.mobile}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: ${spacing.s150};
  }
`;

const StyledSkeletonCard = styled.div`
  border-radius: ${radius.lg};
  overflow: hidden;
  background-color: ${colors.bgSecondary};
  border: 1px solid ${colors.borderSubtle};
  animation: ${pulse} 1.4s ease-in-out infinite;
`;

const StyledSkeletonPoster = styled.div`
  width: 100%;
  aspect-ratio: 2 / 3;
  background-color: ${colors.bgSurface};
`;

const StyledSkeletonBody = styled.div`
  padding: ${spacing.s150};
  display: flex;
  flex-direction: column;
  gap: ${spacing.s100};
`;

const StyledSkeletonLine = styled.div<{ $width?: string }>`
  height: 12px;
  border-radius: ${radius.sm};
  background-color: ${colors.bgElevated};
  width: ${({ $width }) => $width ?? "100%"};
`;

export {
  StyledGrid,
  StyledSkeletonBody,
  StyledSkeletonCard,
  StyledSkeletonLine,
  StyledSkeletonPoster,
};
