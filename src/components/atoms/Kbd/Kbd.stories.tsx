import type { Meta, StoryObj } from "@storybook/react-vite";

import { Kbd } from "./Kbd";

const meta = {
  title: "Atoms/Kbd",
  component: Kbd,
  args: { children: "Esc" },
} satisfies Meta<typeof Kbd>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Shortcut: Story = {
  render: () => (
    <span className="sb-row">
      <Kbd>Ctrl</Kbd>
      <Kbd>K</Kbd>
    </span>
  ),
};
