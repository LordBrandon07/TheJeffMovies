import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { GlobalStyles } from "@design/styles";

import { App } from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <GlobalStyles />
    <App />
  </StrictMode>,
);
