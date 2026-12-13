import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import { Stepper } from "./Stepper";

const steps = [
  { label: "Pick a pond", description: "Three are open" },
  { label: "Say who you are" },
  { label: "Jump in", description: "Takes a second" },
];

const meta = {
  title: "Molecules/Stepper",
  component: Stepper,
  args: { steps, current: 1 },
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Column: Story = { args: { direction: "column" } };
export const CanGoBack: Story = {
  args: { current: 2 },
  render: function Render(args) {
    const [current, setCurrent] = useState(args.current);
    return <Stepper {...args} current={current} onStepSelect={setCurrent} />;
  },
};
export const Invalid: Story = {
  args: {
    current: 2,
    steps: [{ ...steps[0]!, invalid: true }, ...steps.slice(1)],
  },
};
export const AllDone: Story = { args: { current: 3 } };
export const LongNames: Story = {
  args: {
    current: 1,
    steps: [
      { label: "Read every word of the rules of the pond" },
      { label: "supercalifragilisticexpialidocious" },
      { label: "Jump", description: "Only after the heron has gone home" },
      { label: "Dry off" },
    ],
  },
};
