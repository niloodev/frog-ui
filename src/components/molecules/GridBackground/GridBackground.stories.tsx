import type { Meta, StoryObj } from "@storybook/react-vite";

import { GridBackground } from "./GridBackground";

const meta = {
  title: "Molecules/GridBackground",
  component: GridBackground,
} satisfies Meta<typeof GridBackground>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div style={{ position: "relative", height: 320 }}>
      <GridBackground {...args} />
    </div>
  ),
};
export const Interactive: Story = {
  ...Default,
  args: { interactive: true, fade: true },
};
export const Drift: Story = {
  ...Default,
  args: { interactive: true, drift: true, fade: true },
};
