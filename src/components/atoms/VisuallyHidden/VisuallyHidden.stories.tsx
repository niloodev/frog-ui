import type { Meta, StoryObj } from "@storybook/react-vite";

import { VisuallyHidden } from "./VisuallyHidden";

const meta = {
  title: "Atoms/VisuallyHidden",
  component: VisuallyHidden,
  args: { children: "3 unread messages" },
} satisfies Meta<typeof VisuallyHidden>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <p>
      The hidden text comes after this sentence. <VisuallyHidden {...args} />
    </p>
  ),
};
