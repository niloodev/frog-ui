import type { Meta, StoryObj } from "@storybook/react-vite";

import { UserIcon } from "@/components/atoms/Icon";

import { Input } from "./Input";

const meta = {
  title: "Atoms/Input",
  component: Input,
  args: { label: "Player name", placeholder: "frog" },
  decorators: [
    (Story) => (
      <div className="sb-stack">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithHint: Story = {
  args: { hint: "Other players see this name" },
};
export const WithError: Story = {
  args: { defaultValue: "f", error: "Use at least 3 letters" },
};
export const WithIconAndSuffix: Story = {
  args: { icon: <UserIcon />, suffix: ".sav", defaultValue: "slot-01" },
};
export const Disabled: Story = {
  args: { disabled: true, defaultValue: "frog" },
};
export const Sizes: Story = {
  render: () => (
    <div className="sb-stack">
      <Input label="Small" size="sm" />
      <Input label="Medium" size="md" />
      <Input label="Large" size="lg" />
    </div>
  ),
};
