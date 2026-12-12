import type { Meta, StoryObj } from "@storybook/react-vite";

import { CountUp } from "./CountUp";

const meta = {
  title: "Atoms/CountUp",
  component: CountUp,
  args: { to: 1248 },
} satisfies Meta<typeof CountUp>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Formatted: Story = {
  args: { format: (value: number) => `${value.toLocaleString("en-US")} saves` },
};
