import { createContext, useContext } from "react";

type ThemePreference = "dark" | "light" | "auto";
type ResolvedTheme = "dark" | "light";

interface IThemeContextValue {
  preference: ThemePreference;
  resolvedTheme: ResolvedTheme;
  setPreference: (preference: ThemePreference) => void;
  cycleTheme: () => void;
}

const ThemeContext = createContext<IThemeContextValue | undefined>(undefined);

function useTheme(): IThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme debe utilizarse dentro de ThemeProvider");
  }
  return context;
}

export { ThemeContext, useTheme };
export type { IThemeContextValue, ResolvedTheme, ThemePreference };
