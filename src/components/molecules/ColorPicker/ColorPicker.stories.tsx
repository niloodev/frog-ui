import type { Meta, StoryObj } from "@storybook/react-vite";

import { IconButton, UndoIcon } from "@/components/atoms";

import { ColorPicker } from "./ColorPicker";

const swatches = [
  "#4dea8a",
  "#5b9cff",
  "#f5c451",
  "#5fd4ea",
  "#ea6bd6",
  "#ff6b6b",
  "#ffffff",
  "#07080a",
];

const meta = {
  title: "Molecules/ColorPicker",
  component: ColorPicker,
  args: { label: "Phosphor", defaultValue: "#4dea8a", swatches },
  decorators: [
    (Story) => (
      <div className="sb-narrow">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ColorPicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Inline: Story = { args: { inline: true } };
export const Empty: Story = {
  args: { defaultValue: "", hint: "Leave it empty to follow the page" },
};
export const WithoutSwatches: Story = {
  args: { swatches: undefined, inline: true },
};
export const WithError: Story = {
  args: { error: "Pick one the heron cannot see" },
};
export const Disabled: Story = { args: { disabled: true, inline: true } };

export const NamedSwatches: Story = {
  args: {
    inline: true,
    swatches: [
      { value: "#4dea8a", label: "Phosphor green" },
      { value: "#a06bff", label: "Purple" },
      { value: "#ff8a4c", label: "Orange" },
    ],
  },
};
export const WithAction: Story = {
  args: {
    hint: "The color of the game, on its card",
    suffix: (
      <IconButton label="Back to the default" icon={<UndoIcon />} size="sm" />
    ),
  },
};
