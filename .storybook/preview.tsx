import type { Preview } from "@storybook/react-vite";

import "../src/styles/index.css";
import "../src/styles/fonts.css";
import "./preview.css";
import { theme } from "./theme.ts";

const ACCENTS = ["green", "azure", "amber", "cyan", "magenta"];

const preview: Preview = {
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    backgrounds: { disable: true },
    controls: { expanded: true, sort: "requiredFirst" },
    docs: { theme: theme },
    a11y: { test: "error" },
    options: {
      storySort: {
        order: [
          "Kitchen sink",
          "Foundations",
          "Atoms",
          "Molecules",
          "Organisms",
        ],
      },
    },
  },
  globalTypes: {
    accent: {
      description: "Accent color",
      toolbar: {
        title: "Accent",
        icon: "paintbrush",
        items: ACCENTS,
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { accent: "green" },
  decorators: [
    (Story, { globals }) => (
      <div className="frog-root frog-story" data-accent={globals.accent}>
        <Story />
      </div>
    ),
  ],
};

export default preview;
