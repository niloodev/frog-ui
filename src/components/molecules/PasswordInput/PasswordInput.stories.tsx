import type { Meta, StoryObj } from "@storybook/react-vite";

import { PasswordInput } from "./PasswordInput";

const meta = {
  title: "Molecules/PasswordInput",
  component: PasswordInput,
  args: { label: "Password" },
  decorators: [
    (Story) => (
      <div className="sb-stack">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PasswordInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Filled: Story = {
  args: { defaultValue: "ribbit-ribbit", hint: "At least 12 characters" },
};
export const WithError: Story = {
  args: { defaultValue: "frog", error: "Use at least 12 characters" },
};
export const Disabled: Story = {
  args: { disabled: true, defaultValue: "ribbit-ribbit" },
};
