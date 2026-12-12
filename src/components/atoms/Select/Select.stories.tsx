import type { Meta, StoryObj } from "@storybook/react-vite";

import { Select } from "./Select";

const meta = {
  title: "Atoms/Select",
  component: Select,
  args: {
    label: "Sort by",
    options: ["Recently played", "Title", "Rating", "Time played"],
  },
  decorators: [
    (Story) => (
      <div className="sb-stack">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithPlaceholder: Story = {
  args: {
    label: "Region",
    placeholder: "Choose a region",
    options: ["PAL", "NTSC-U", "NTSC-J"],
  },
};
export const WithError: Story = { args: { error: "Choose how to sort" } };
export const Disabled: Story = { args: { disabled: true } };
export const DisabledOption: Story = {
  args: {
    label: "Region",
    options: [
      { value: "pal", label: "PAL" },
      { value: "ntsc", label: "NTSC, sold out", disabled: true },
    ],
  },
};
