import { BrowserRouter } from "react-router-dom";

import { CollectionProvider } from "@context/CollectionContext";
import { ProfileProvider } from "@context/ProfileContext";
import { ThemeProvider } from "@context/ThemeContext";
import { AppRoutes } from "@routes/AppRoutes";

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <ProfileProvider>
          <CollectionProvider>
            <AppRoutes />
          </CollectionProvider>
        </ProfileProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export { App };
