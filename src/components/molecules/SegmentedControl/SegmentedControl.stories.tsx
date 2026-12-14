import type { Meta, StoryObj } from "@storybook/react-vite";

import { ChartIcon, TableIcon } from "@/components/atoms";

import { SegmentedControl } from "./SegmentedControl";

const meta = {
  title: "Molecules/SegmentedControl",
  component: SegmentedControl,
  args: {
    label: "Library",
    items: [
      { value: "media", label: "Media" },
      { value: "games", label: "Games" },
      { value: "apps", label: "Apps" },
    ],
  },
} satisfies Meta<typeof SegmentedControl>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Small: Story = { args: { size: "sm" } };
export const IconsOnly: Story = {
  args: {
    label: "View",
    items: [
      { value: "table", label: "Table", icon: <TableIcon />, iconOnly: true },
      { value: "chart", label: "Chart", icon: <ChartIcon />, iconOnly: true },
    ],
  },
};
export const Solid: Story = { args: { fill: "solid" } };
export const Chips: Story = { args: { variant: "chips", fill: "solid" } };
export const Block: Story = { args: { block: true } };
export const ManyItems: Story = {
  args: {
    items: [
      "Episodes",
      "Soundtrack",
      "Speedruns",
      "Screenshots",
      "Reviews",
    ].map((label) => ({ value: label, label })),
  },
};
