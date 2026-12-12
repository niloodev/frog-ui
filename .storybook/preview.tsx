import type { Preview } from "@storybook/react-vite";
import { themes } from "storybook/theming";

import "../src/styles/index.css";
import "../src/styles/fonts.css";
import "./preview.css";

const ACCENTS = ["green", "azure", "amber", "cyan", "magenta"];

const preview: Preview = {
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    backgrounds: { disable: true },
    controls: { expanded: true, sort: "requiredFirst" },
    docs: { theme: themes.dark },
    a11y: { test: "error" },
    options: {
      storySort: { order: ["Foundations", "Atoms", "Molecules", "Organisms"] },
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
