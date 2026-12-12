import type { Meta, StoryObj } from "@storybook/react-vite";

import { WindowDots } from "./WindowDots";

const meta = {
  title: "Atoms/WindowDots",
  component: WindowDots,
} satisfies Meta<typeof WindowDots>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Small: Story = { args: { size: "sm" } };
