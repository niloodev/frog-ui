import type { Meta, StoryObj } from "@storybook/react-vite";

import { TerminalPrompt } from "./TerminalPrompt";

const meta = {
  title: "Atoms/TerminalPrompt",
  component: TerminalPrompt,
  args: { onCommand: () => undefined },
} satisfies Meta<typeof TerminalPrompt>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const OtherPrompt: Story = { args: { prompt: ">", label: "Search" } };
export const WithText: Story = {
  args: { defaultValue: "npm install @niloodev/frog-ui" },
};
export const LongText: Story = {
  args: {
    defaultValue:
      "git log --oneline --graph --decorate --all --since=2026-01-01 --author=frog",
  },
};
export const Disabled: Story = { args: { disabled: true } };
