import type { Meta, StoryObj } from "@storybook/react-vite";

import { Combobox } from "./Combobox";

const meta = {
  title: "Molecules/Combobox",
  component: Combobox,
  args: {
    label: "Home pond",
    placeholder: "Type to search",
    options: [
      { value: "north", label: "North pond", description: "Quiet, cold" },
      { value: "mill", label: "Old mill", description: "Crowded at night" },
      {
        value: "moon",
        label: "Moon lake",
        description: "Closed",
        disabled: true,
      },
      { value: "sao", label: "São Tomé marsh", description: "Warm" },
      { value: "reed", label: "Reed bank" },
    ],
  },
  decorators: [
    (Story) => (
      <div className="sb-stack">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Combobox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Chosen: Story = { args: { defaultValue: "mill" } };
export const PlainText: Story = {
  args: { label: "Region", options: ["PAL", "NTSC-U", "NTSC-J", "SECAM"] },
};
export const WithError: Story = { args: { error: "Choose where you sleep" } };
export const Disabled: Story = {
  args: { disabled: true, defaultValue: "north" },
};
export const Inline: Story = { args: { inline: true } };
