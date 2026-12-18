import { SignUp } from "@clerk/react";

import { AuthShell } from "@components/auth/AuthShell";
import { useTheme } from "@context/ThemeContext";
import { labels } from "@i18n/labels";

function SignUpPage() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <AuthShell
      title={labels.auth.signUpTitle}
      subtitle={labels.auth.signUpSubtitle}
    >
      <SignUp
        routing="path"
        path="/sign-up"
        signInUrl="/sign-in"
        fallbackRedirectUrl="/"
        appearance={{
          variables: {
            colorPrimary: isDark ? "#00ffff" : "#00838f",
            colorPrimaryForeground: isDark ? "#000000" : "#ffffff",
            colorBackground: isDark ? "#0d0d0d" : "#ffffff",
            colorForeground: isDark ? "#ffffff" : "#0a0a0a",
            colorMutedForeground: isDark ? "#a1a1aa" : "#52525b",
            colorInput: isDark ? "#161616" : "#f7f8fa",
            colorInputForeground: isDark ? "#ffffff" : "#0a0a0a",
            colorBorder: isDark
              ? "rgba(255, 255, 255, 0.14)"
              : "rgba(0, 0, 0, 0.14)",
            borderRadius: "10px",
          },
          elements: {
            cardBox: {
              boxShadow: isDark
                ? "0 18px 40px rgba(0, 0, 0, 0.7)"
                : "0 12px 28px rgba(0, 0, 0, 0.1)",
              border: isDark
                ? "1px solid rgba(255, 255, 255, 0.12)"
                : "1px solid rgba(0, 0, 0, 0.12)",
            },
            formButtonPrimary: {
              color: isDark ? "#000000" : "#ffffff",
              fontWeight: 700,
            },
          },
        }}
      />
    </AuthShell>
  );
}

export { SignUpPage };
