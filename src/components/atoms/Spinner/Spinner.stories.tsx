import type { Meta, StoryObj } from "@storybook/react-vite";

import { Spinner } from "./Spinner";

const meta = {
  title: "Atoms/Spinner",
  component: Spinner,
  args: {},
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Blocks: Story = {};
export const Line: Story = { args: { variant: "line" } };
export const Tape: Story = { args: { variant: "tape" } };

export const Sizes: Story = {
  render: () => (
    <div className="sb-row">
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
      <Spinner size="sm" variant="tape" />
      <Spinner size="md" variant="tape" />
      <Spinner size="lg" variant="tape" />
    </div>
  ),
};
