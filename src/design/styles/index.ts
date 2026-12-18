import { createGlobalStyle } from "styled-components";

import { colors } from "@design/tokens";

const GlobalStyles = createGlobalStyle`
  :root,
  :root[data-theme="dark"] {
    color-scheme: dark;
    --color-bg-primary: #0b0e14;
    --color-bg-secondary: #121722;
    --color-bg-surface: #181f2e;
    --color-bg-elevated: #20293d;
    --color-bg-header: rgba(11, 14, 20, 0.88);
    --color-bg-overlay: rgba(7, 10, 16, 0.84);
    --color-surface-hover: #242e44;
    --color-border-subtle: rgba(148, 163, 184, 0.14);
    --color-border-strong: rgba(148, 163, 184, 0.28);
    --color-text-primary: #f8fafc;
    --color-text-secondary: #cbd5e1;
    --color-text-muted: #94a3b8;
    --color-accent-primary: #f5b301;
    --color-accent-hover: #ffca2c;
    --color-accent-soft: rgba(245, 179, 1, 0.15);
    --color-accent-text-on: #0b0e14;
    --color-movie-badge-bg: rgba(59, 130, 246, 0.24);
    --color-movie-badge-text: #bfdbfe;
    --color-tv-badge-bg: rgba(168, 85, 247, 0.24);
    --color-tv-badge-text: #e9d5ff;
    --color-success: #22c55e;
    --color-success-soft: rgba(34, 197, 94, 0.15);
    --color-success-text: #4ade80;
    --color-warning: #f59e0b;
    --color-warning-soft: rgba(245, 158, 11, 0.16);
    --color-warning-text: #fcd34d;
    --color-danger: #ef4444;
    --color-danger-soft: rgba(239, 68, 68, 0.15);
    --color-danger-text: #fca5a5;
    --color-card-shadow: 0 14px 28px rgba(0, 0, 0, 0.45);
    --color-hero-overlay-start: rgba(11, 14, 20, 0.96);
    --color-hero-overlay-mid: rgba(11, 14, 20, 0.82);
    --color-hero-overlay-end: rgba(11, 14, 20, 0.92);
    --color-score-bar-bg: #0b0e14;
    --color-poster-badge-bg: rgba(11, 14, 20, 0.88);
  }

  :root[data-theme="light"] {
    color-scheme: light;
    --color-bg-primary: #f3f5f9;
    --color-bg-secondary: #ffffff;
    --color-bg-surface: #e9eef5;
    --color-bg-elevated: #dfe6f0;
    --color-bg-header: rgba(255, 255, 255, 0.92);
    --color-bg-overlay: rgba(15, 23, 42, 0.56);
    --color-surface-hover: #d8e1ed;
    --color-border-subtle: rgba(15, 23, 42, 0.1);
    --color-border-strong: rgba(15, 23, 42, 0.22);
    --color-text-primary: #0f172a;
    --color-text-secondary: #334155;
    --color-text-muted: #526074;
    --color-accent-primary: #c48400;
    --color-accent-hover: #a86f00;
    --color-accent-soft: rgba(196, 132, 0, 0.14);
    --color-accent-text-on: #ffffff;
    --color-movie-badge-bg: rgba(37, 99, 235, 0.15);
    --color-movie-badge-text: #1d4ed8;
    --color-tv-badge-bg: rgba(126, 34, 206, 0.15);
    --color-tv-badge-text: #7e22ce;
    --color-success: #15803d;
    --color-success-soft: rgba(22, 163, 74, 0.14);
    --color-success-text: #166534;
    --color-warning: #b45309;
    --color-warning-soft: rgba(217, 119, 6, 0.14);
    --color-warning-text: #92400e;
    --color-danger: #dc2626;
    --color-danger-soft: rgba(220, 38, 38, 0.12);
    --color-danger-text: #991b1b;
    --color-card-shadow: 0 12px 24px rgba(15, 23, 42, 0.12);
    --color-hero-overlay-start: rgba(255, 255, 255, 0.96);
    --color-hero-overlay-mid: rgba(243, 245, 249, 0.88);
    --color-hero-overlay-end: rgba(255, 255, 255, 0.94);
    --color-score-bar-bg: #dbe3ee;
    --color-poster-badge-bg: rgba(15, 23, 42, 0.86);
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    margin: 0;
    padding: 0;
    min-height: 100vh;
    font-family: "Inter", system-ui, -apple-system, sans-serif;
    background-color: ${colors.bgPrimary};
    color: ${colors.textPrimary};
    transition: background-color 0.25s ease, color 0.25s ease;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: "Outfit", "Inter", system-ui, sans-serif;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  button,
  input,
  textarea,
  select {
    font-family: inherit;
  }

  :focus-visible {
    outline: 2px solid ${colors.accentPrimary};
    outline-offset: 2px;
  }
`;

export { GlobalStyles };
