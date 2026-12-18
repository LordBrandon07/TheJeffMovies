import { BrowserRouter } from "react-router-dom";

import { CollectionProvider } from "@context/CollectionContext";
import { ProfileProvider } from "@context/ProfileContext";
import { AppRoutes } from "@routes/AppRoutes";

function App() {
  return (
    <BrowserRouter>
      <ProfileProvider>
        <CollectionProvider>
          <AppRoutes />
        </CollectionProvider>
      </ProfileProvider>
    </BrowserRouter>
  );
}

export { App };
