import { createGlobalStyle } from "styled-components";

import { colors } from "@design/tokens";

const GlobalStyles = createGlobalStyle`
  :root,
  :root[data-theme="dark"] {
    color-scheme: dark;
    --color-bg-primary: #000000;
    --color-bg-secondary: #0d0d0d;
    --color-bg-surface: #161616;
    --color-bg-elevated: #1f1f1f;
    --color-bg-header: rgba(0, 0, 0, 0.88);
    --color-bg-overlay: rgba(0, 0, 0, 0.82);
    --color-surface-hover: #262626;
    --color-border-subtle: rgba(255, 255, 255, 0.08);
    --color-border-strong: rgba(255, 255, 255, 0.18);
    --color-text-primary: #ffffff;
    --color-text-secondary: #d4d4d8;
    --color-text-muted: #8e8e93;
    --color-accent-primary: #00ffff;
    --color-accent-hover: #4dfdfd;
    --color-accent-soft: rgba(0, 255, 255, 0.12);
    --color-accent-text-on: #000000;
    --color-movie-badge-bg: rgba(0, 255, 255, 0.16);
    --color-movie-badge-text: #7fffff;
    --color-tv-badge-bg: rgba(168, 85, 247, 0.24);
    --color-tv-badge-text: #e9d5ff;
    --color-success: #10b981;
    --color-success-soft: rgba(16, 185, 129, 0.14);
    --color-success-text: #34d399;
    --color-warning: #f59e0b;
    --color-warning-soft: rgba(245, 158, 11, 0.14);
    --color-warning-text: #fcd34d;
    --color-danger: #ef4444;
    --color-danger-soft: rgba(239, 68, 68, 0.14);
    --color-danger-text: #fca5a5;
    --color-card-shadow: 0 18px 36px rgba(0, 0, 0, 0.72);
    --color-hero-overlay-start: rgba(0, 0, 0, 0.96);
    --color-hero-overlay-mid: rgba(0, 0, 0, 0.8);
    --color-hero-overlay-end: rgba(0, 0, 0, 0.94);
    --color-score-bar-bg: #1f1f1f;
    --color-poster-badge-bg: rgba(0, 0, 0, 0.84);
  }

  :root[data-theme="light"] {
    color-scheme: light;
    --color-bg-primary: #f7f8fa;
    --color-bg-secondary: #ffffff;
    --color-bg-surface: #eef0f4;
    --color-bg-elevated: #e4e7ed;
    --color-bg-header: rgba(255, 255, 255, 0.92);
    --color-bg-overlay: rgba(10, 10, 10, 0.56);
    --color-surface-hover: #dde1e8;
    --color-border-subtle: rgba(10, 10, 10, 0.08);
    --color-border-strong: rgba(10, 10, 10, 0.2);
    --color-text-primary: #0a0a0a;
    --color-text-secondary: #27272a;
    --color-text-muted: #52525b;
    --color-accent-primary: #00838f;
    --color-accent-hover: #006972;
    --color-accent-soft: rgba(0, 131, 143, 0.12);
    --color-accent-text-on: #ffffff;
    --color-movie-badge-bg: rgba(0, 131, 143, 0.14);
    --color-movie-badge-text: #006064;
    --color-tv-badge-bg: rgba(126, 34, 206, 0.14);
    --color-tv-badge-text: #6b21a8;
    --color-success: #047857;
    --color-success-soft: rgba(4, 120, 87, 0.12);
    --color-success-text: #065f46;
    --color-warning: #b45309;
    --color-warning-soft: rgba(180, 83, 9, 0.12);
    --color-warning-text: #92400e;
    --color-danger: #dc2626;
    --color-danger-soft: rgba(220, 38, 38, 0.12);
    --color-danger-text: #991b1b;
    --color-card-shadow: 0 12px 28px rgba(10, 10, 10, 0.12);
    --color-hero-overlay-start: rgba(255, 255, 255, 0.96);
    --color-hero-overlay-mid: rgba(247, 248, 250, 0.88);
    --color-hero-overlay-end: rgba(255, 255, 255, 0.95);
    --color-score-bar-bg: #e4e7ed;
    --color-poster-badge-bg: rgba(0, 0, 0, 0.82);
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
    font-family: "Plus Jakarta Sans", "Inter", system-ui, sans-serif;
    letter-spacing: -0.02em;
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
