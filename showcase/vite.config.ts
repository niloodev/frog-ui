import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

import { alias } from "../vite.shared.ts";
import { componentProps } from "./props-plugin.ts";

export default defineConfig({
  base: "./",
  plugins: [react(), componentProps()],
  resolve: { alias },
  server: { port: 5180 },
  preview: { port: 5181 },
});
