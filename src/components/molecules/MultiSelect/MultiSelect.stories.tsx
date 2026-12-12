import type { Meta, StoryObj } from "@storybook/react-vite";

import { MultiSelect } from "./MultiSelect";

const meta = {
  title: "Molecules/MultiSelect",
  component: MultiSelect,
  args: {
    label: "Systems",
    placeholder: "Type to search",
    options: [
      "Console",
      "Handheld",
      "Arcade",
      "Desktop",
      "Phone",
      "Calculator",
    ],
  },
  decorators: [
    (Story) => (
      <div className="sb-stack">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof MultiSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Chosen: Story = {
  args: { defaultValue: ["Handheld", "Calculator"] },
};
export const UpToTwo: Story = {
  args: { max: 2, defaultValue: ["Arcade"], hint: "Two at most" },
};
export const WithError: Story = { args: { error: "Choose at least one" } };
export const Disabled: Story = {
  args: { disabled: true, defaultValue: ["Arcade"] },
};
export const Inline: Story = { args: { inline: true } };
