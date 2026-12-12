import type { Meta, StoryObj } from "@storybook/react-vite";

import { StatusDot } from "./StatusDot";

const meta = {
  title: "Atoms/StatusDot",
  component: StatusDot,
  args: { children: "Installed" },
} satisfies Meta<typeof StatusDot>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Live: Story = {
  args: { tone: "danger", live: true, children: "Recording" },
};
export const Off: Story = { args: { tone: "neutral", children: "Archived" } };
