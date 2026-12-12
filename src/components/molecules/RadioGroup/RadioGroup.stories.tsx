import type { Meta, StoryObj } from "@storybook/react-vite";

import { RadioGroup } from "./RadioGroup";

const meta = {
  title: "Molecules/RadioGroup",
  component: RadioGroup,
  args: {
    label: "Difficulty",
    defaultValue: "calm",
    options: [
      { value: "calm", label: "Calm" },
      { value: "wild", label: "Wild" },
      { value: "heron", label: "Heron", disabled: true },
    ],
  },
  decorators: [
    (Story) => (
      <div className="sb-stack">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Inline: Story = { args: { inline: true } };
export const Cards: Story = {
  args: {
    variant: "cards",
    label: "Save location",
    options: [
      {
        value: "calm",
        label: "This machine",
        description: "Nothing leaves your disk. You make the copies.",
      },
      {
        value: "cloud",
        label: "The cloud",
        description: "Follows you to other machines, and needs an account.",
      },
    ],
  },
};
export const InlineCards: Story = {
  args: { ...Cards.args, inline: true },
};
export const WithError: Story = {
  args: { defaultValue: "", error: "Pick one to go on" },
};
export const Disabled: Story = { args: { disabled: true } };
