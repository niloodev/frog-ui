import type { Meta, StoryObj } from "@storybook/react-vite";

import { ClockIcon } from "@/components/atoms";

import { StatTile } from "./StatTile";

const meta = {
  title: "Molecules/StatTile",
  component: StatTile,
  args: { label: "Hours this month", value: 148, unit: "h" },
  decorators: [
    (Story) => (
      <div className="sb-stack">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof StatTile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Complete: Story = {
  args: {
    icon: <ClockIcon />,
    tone: "info",
    bars: [4, 7, 5, 9, 6, 11],
    trend: "12 hours more than in November",
  },
};
export const Zero: Story = { args: { value: 0, bars: [0, 0, 0, 0] } };
