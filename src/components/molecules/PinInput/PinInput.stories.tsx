import type { Meta, StoryObj } from "@storybook/react-vite";

import { PinInput } from "./PinInput";

const meta = {
  title: "Molecules/PinInput",
  component: PinInput,
  args: { label: "Phone code" },
  decorators: [
    (Story) => (
      <div className="sb-stack">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PinInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const HalfWay: Story = { args: { defaultValue: "204" } };
export const Letters: Story = {
  args: {
    label: "Invite code",
    length: 4,
    characters: "letters",
    defaultValue: "FR0G",
  },
};
export const Masked: Story = {
  args: { label: "PIN", length: 4, masked: true, defaultValue: "1234" },
};
export const WithError: Story = {
  args: { defaultValue: "204817", error: "That code has expired" },
};
export const EightOnASmallScreen: Story = { args: { length: 8 } };
export const Disabled: Story = { args: { disabled: true } };
export const Block: Story = { args: { block: true, defaultValue: "204" } };
