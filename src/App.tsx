import { ClerkProvider } from "@clerk/react";
import { esES } from "@clerk/localizations";
import { BrowserRouter } from "react-router-dom";

import { ClerkSetupScreen } from "@components/auth/ClerkSetupScreen";
import { environment } from "@config/environment";
import { CollectionProvider } from "@context/CollectionContext";
import { ProfileProvider } from "@context/ProfileContext";
import { ThemeProvider } from "@context/ThemeContext";
import { AppRoutes } from "@routes/AppRoutes";

function App() {
  const publishableKey = environment.CLERK_PUBLISHABLE_KEY.trim();

  if (!publishableKey) {
    return (
      <ThemeProvider>
        <ClerkSetupScreen />
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider>
      <ClerkProvider
        publishableKey={publishableKey}
        localization={esES}
        afterSignOutUrl="/sign-in"
      >
        <BrowserRouter>
          <ProfileProvider>
            <CollectionProvider>
              <AppRoutes />
            </CollectionProvider>
          </ProfileProvider>
        </BrowserRouter>
      </ClerkProvider>
    </ThemeProvider>
  );
}

export { App };
