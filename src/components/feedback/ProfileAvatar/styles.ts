import styled from "styled-components";

import { colors, radius } from "@design/tokens";

const StyledAvatarFrame = styled.div<{ $size: number; $bordered?: boolean }>`
  width: ${({ $size }) => `${$size}px`};
  height: ${({ $size }) => `${$size}px`};
  border-radius: ${radius.full};
  overflow: hidden;
  flex-shrink: 0;
  background-color: ${colors.bgSurface};
  border: ${({ $bordered }) =>
    $bordered ? `2px solid ${colors.borderStrong}` : "none"};
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

const StyledAvatarImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`;

export { StyledAvatarFrame, StyledAvatarImg };
