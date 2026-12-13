import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

import { alias } from "./vite.shared.ts";

export default defineConfig({
  plugins: [react()],
  resolve: { alias },
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.{ts,tsx}", "showcase/src/**/*.test.{ts,tsx}"],
    setupFiles: ["./vitest.setup.ts"],
    restoreMocks: true,
  },
});
