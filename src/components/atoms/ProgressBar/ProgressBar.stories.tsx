import type { Meta, StoryObj } from "@storybook/react-vite";

import { ProgressBar } from "./ProgressBar";

const meta = {
  title: "Atoms/ProgressBar",
  component: ProgressBar,
  args: { label: "Cowboy Bebop", value: 7, max: 26, valueText: "7 / 26 eps" },
} satisfies Meta<typeof ProgressBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Bar: Story = { args: { variant: "bar" } };
export const Sizes: Story = {
  render: (args) => (
    <div className="sb-stack">
      <ProgressBar {...args} size="sm" label="Small" />
      <ProgressBar {...args} size="md" label="Medium" />
      <ProgressBar {...args} size="lg" label="Large" />
    </div>
  ),
};
export const Percentage: Story = { args: { valueText: true } };
export const Complete: Story = {
  args: { value: 26, valueText: "26 / 26 eps", tone: "info" },
};
export const Empty: Story = {
  args: { value: 0, max: 0, valueText: "No episodes" },
};
export const Indeterminate: Story = {
  args: { label: "Scanning folders", value: undefined, valueText: undefined },
};
export const IndeterminateBar: Story = {
  args: {
    label: "Loading tape",
    value: undefined,
    valueText: undefined,
    variant: "bar",
  },
};

export const Ongoing: Story = {
  args: {
    label: "Season 3, still airing",
    ongoing: true,
    valueText: "Episode 7",
  },
};
