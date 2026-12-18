import { useAuth } from "@clerk/react";
import { Navigate, Outlet } from "react-router-dom";
import styled, { keyframes } from "styled-components";

import logoSvg from "@assets/images/logo.svg";
import { colors, spacing } from "@design/tokens";
import { labels } from "@i18n/labels";

const pulse = keyframes`
  0%, 100% { opacity: 0.55; transform: scale(0.96); }
  50% { opacity: 1; transform: scale(1); }
`;

const StyledLoaderScreen = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${spacing.s200};
  background-color: ${colors.bgPrimary};
  color: ${colors.textMuted};
  font-size: 0.9375rem;

  img {
    width: 56px;
    height: 56px;
    animation: ${pulse} 1.5s ease-in-out infinite;
  }
`;

function ProtectedRoute() {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) {
    return (
      <StyledLoaderScreen>
        <img src={logoSvg} alt={labels.common.appName} />
        <span>{labels.auth.loadingSession}</span>
      </StyledLoaderScreen>
    );
  }

  if (!isSignedIn) {
    return <Navigate to="/sign-in" replace />;
  }

  return <Outlet />;
}

export { ProtectedRoute };
