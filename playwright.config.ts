import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  workers: process.env.CI ? undefined : 2,
  forbidOnly: Boolean(process.env.CI),
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: { ...devices["Desktop Chrome"], trace: "retain-on-failure" },
  webServer: [
    {
      command:
        "npx vite preview --port 6106 --strictPort --outDir storybook-static",
      wait: { stdout: /Local:/ },
    },
    {
      command: "npx vite preview showcase --port 5181 --strictPort",
      wait: { stdout: /Local:/ },
    },
  ],
});
