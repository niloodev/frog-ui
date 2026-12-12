import type { StorybookConfig } from "@storybook/react-vite";
import { mergeConfig } from "vite";

import { alias } from "../vite.shared.ts";

const config: StorybookConfig = {
  framework: "@storybook/react-vite",
  stories: ["../src/**/*.stories.tsx"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  core: { disableTelemetry: true },
  viteFinal: (base) => mergeConfig(base, { base: "./", resolve: { alias } }),
};

export default config;
