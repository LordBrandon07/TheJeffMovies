import type { ReactNode } from "react";
import { Monitor, Moon, Sun } from "lucide-react";

import logoSvg from "@assets/images/logo.svg";
import { useTheme } from "@context/ThemeContext";
import { labels } from "@i18n/labels";

import {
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
} from "./styles";

interface IAuthShellProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

function AuthShell({ title, subtitle, children }: IAuthShellProps) {
  const { preference, cycleTheme } = useTheme();
  const themeLabel =
    preference === "dark"
      ? labels.navigation.themeDark
      : preference === "light"
        ? labels.navigation.themeLight
        : labels.navigation.themeAuto;

  return (
    <StyledPage>
      <StyledBrandPanel>
        <StyledTopRow>
          <StyledBrand>
            <img src={logoSvg} alt={labels.common.appName} />
            <span>
              The<StyledAccent>Jeff</StyledAccent>Movies
            </span>
          </StyledBrand>
          <StyledThemeToggle
            type="button"
            onClick={cycleTheme}
            title={themeLabel}
            aria-label={themeLabel}
          >
            {preference === "dark" ? (
              <Moon size={16} />
            ) : preference === "light" ? (
              <Sun size={16} />
            ) : (
              <Monitor size={16} />
            )}
          </StyledThemeToggle>
        </StyledTopRow>

        <StyledBrandCopy>
          <h1>{labels.home.heroTitle}</h1>
          <p>{labels.auth.brandTagline}</p>
        </StyledBrandCopy>

        <StyledFooterNote>{labels.common.tmdbAttribution}</StyledFooterNote>
      </StyledBrandPanel>

      <StyledFormPanel>
        <StyledFormHeading>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </StyledFormHeading>
        {children}
      </StyledFormPanel>
    </StyledPage>
  );
}

export { AuthShell };
export type { IAuthShellProps };
