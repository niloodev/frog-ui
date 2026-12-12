import "@niloodev/frog-ui/styles.css";
import "@niloodev/frog-ui/fonts.css";
import "./main.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { App } from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
