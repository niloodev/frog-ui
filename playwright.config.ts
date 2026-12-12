import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: { ...devices["Desktop Chrome"], trace: "retain-on-failure" },
  webServer: [
    {
      command:
        "npx vite preview --port 6106 --strictPort --outDir storybook-static",
      url: "http://localhost:6106/index.json",
      reuseExistingServer: !process.env.CI,
    },
    {
      command: "npx vite preview showcase --port 5181 --strictPort",
      url: "http://localhost:5181",
      reuseExistingServer: !process.env.CI,
    },
  ],
});
