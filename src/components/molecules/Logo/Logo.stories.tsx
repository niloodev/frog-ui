import type { Meta, StoryObj } from "@storybook/react-vite";

import { Logo } from "./Logo";

const meta = {
  title: "Molecules/Logo",
  component: Logo,
  args: { name: "FROG-UI" },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: "grid", gap: 20, justifyItems: "start" }}>
      <Logo {...args} size="sm" />
      <Logo {...args} size="md" />
      <Logo {...args} size="lg" name="FROG" />
      <Logo {...args} size="xl" name="FROG" />
    </div>
  ),
};
export const Opening: Story = { args: { size: "xl" } };
