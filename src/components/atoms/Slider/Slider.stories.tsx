import type { Meta, StoryObj } from "@storybook/react-vite";

import { Slider } from "./Slider";

const meta = {
  title: "Atoms/Slider",
  component: Slider,
  args: {
    label: "Volume",
    defaultValue: 60,
    showValue: (value: number) => `${value}%`,
  },
  decorators: [
    (Story) => (
      <div className="sb-stack">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Steps: Story = {
  args: {
    label: "Speed",
    min: 1,
    max: 4,
    defaultValue: 2,
    showValue: (value: number) => `${value}x`,
  },
};
export const Empty: Story = { args: { defaultValue: 0 } };
export const Disabled: Story = { args: { disabled: true } };
