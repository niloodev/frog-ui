import type { Meta, StoryObj } from "@storybook/react-vite";

import { Divider } from "./Divider";

const meta = {
  title: "Atoms/Divider",
  component: Divider,
  args: {},
} satisfies Meta<typeof Divider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithLabel: Story = { args: { children: "or" } };
export const CenteredLabel: Story = {
  args: { children: "or", align: "center", variant: "fade" },
};
export const Dashed: Story = { args: { variant: "dashed" } };

export const Vertical: Story = {
  render: () => (
    <div className="sb-row">
      <span>47 played</span>
      <Divider orientation="vertical" />
      <span>12 left</span>
    </div>
  ),
};
