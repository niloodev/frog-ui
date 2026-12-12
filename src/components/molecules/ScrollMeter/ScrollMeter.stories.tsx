import type { Meta, StoryObj } from "@storybook/react-vite";

import { ScrollMeter } from "./ScrollMeter";

const meta = {
  title: "Molecules/ScrollMeter",
  component: ScrollMeter,
  args: { appearAfter: 0 },
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof ScrollMeter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const LongPage: Story = {
  render: (args) => (
    <div style={{ height: "300vh" }}>
      Scroll down. The meter only shows on wide windows.
      <ScrollMeter {...args} data-visible />
    </div>
  ),
};
