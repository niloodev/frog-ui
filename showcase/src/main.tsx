import "@niloodev/frog-ui/styles.css";
import "@niloodev/frog-ui/fonts.css";
import "./main.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { App } from "./App";
import { AppearanceProvider } from "./hooks/useAppearance";
import { startRouter } from "./hooks/useRoute";

startRouter();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppearanceProvider>
      <App />
    </AppearanceProvider>
  </StrictMode>,
);
