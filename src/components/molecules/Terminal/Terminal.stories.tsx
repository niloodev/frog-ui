import type { Meta, StoryObj } from "@storybook/react-vite";

import { Terminal } from "./Terminal";

const meta = {
  title: "Molecules/Terminal",
  component: Terminal,
  args: {
    lines: [
      { id: 1, kind: "command", content: "frog mount library" },
      { id: 2, kind: "dim", content: "reading 248 files" },
      { id: 3, kind: "success", content: "library mounted" },
      { id: 4, kind: "warning", content: "2 covers are missing" },
      { id: 5, kind: "error", content: "moth-racer.sav is damaged" },
    ],
  },
} satisfies Meta<typeof Terminal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Output: Story = {};
export const Interactive: Story = { args: { onCommand: () => undefined } };
