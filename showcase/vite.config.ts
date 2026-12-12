import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

import { alias } from "../vite.shared.ts";

export default defineConfig({
  base: "./",
  plugins: [react()],
  resolve: { alias },
  server: { port: 5180 },
  preview: { port: 5181 },
});
