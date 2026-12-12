import type { Meta, StoryObj } from "@storybook/react-vite";

import { Checkbox } from "./Checkbox";

const meta = {
  title: "Atoms/Checkbox",
  component: Checkbox,
  args: { label: "Save when I quit" },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Checked: Story = { args: { defaultChecked: true } };
export const Indeterminate: Story = {
  args: { label: "All saves", indeterminate: true },
};
export const WithDescription: Story = {
  args: {
    defaultChecked: true,
    description: "Keeps the last three saves of each game",
  },
};
export const Disabled: Story = { args: { disabled: true } };
