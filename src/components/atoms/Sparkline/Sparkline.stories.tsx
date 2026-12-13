import type { Meta, StoryObj } from "@storybook/react-vite";

import { Sparkline } from "./Sparkline";

const meta = {
  title: "Atoms/Sparkline",
  component: Sparkline,
  args: {
    label: "Hours played, rising this month",
    values: [3, 5, 4, 8, 6, 9, 7, 12, 10, 14],
  },
} satisfies Meta<typeof Sparkline>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Area: Story = {
  args: { area: true, tone: "info", style: { width: "16rem", height: "4rem" } },
};
export const Flat: Story = { args: { label: "Still", values: [4, 4, 4, 4] } };
export const OneValue: Story = { args: { label: "One day", values: [4] } };
export const Empty: Story = { args: { label: "Nothing yet", values: [] } };
