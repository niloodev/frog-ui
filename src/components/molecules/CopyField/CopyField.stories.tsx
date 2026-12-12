import type { Meta, StoryObj } from "@storybook/react-vite";

import { CopyField } from "./CopyField";

const meta = {
  title: "Molecules/CopyField",
  component: CopyField,
  args: { label: "Invite link", value: "https://pond.example/7f3a" },
  decorators: [
    (Story) => (
      <div className="sb-stack">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CopyField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const LongKey: Story = {
  args: {
    label: "Public key",
    value: "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIFrogFrogFrogFrogFrogFrogFrog",
    hint: "Paste it in the settings of the server",
  },
};
export const Disabled: Story = { args: { disabled: true } };
