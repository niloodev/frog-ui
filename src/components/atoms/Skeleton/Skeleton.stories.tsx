import type { Meta, StoryObj } from "@storybook/react-vite";

import { Skeleton } from "./Skeleton";

const meta = {
  title: "Atoms/Skeleton",
  component: Skeleton,
  args: {},
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Text: Story = { args: { width: "60%" } };
export const Block: Story = { args: { shape: "block", height: 160 } };

export const Card: Story = {
  render: () => (
    <div className="sb-narrow" aria-busy="true">
      <Skeleton shape="block" height={220} />
      <Skeleton width="80%" />
      <Skeleton width="45%" />
    </div>
  ),
};
