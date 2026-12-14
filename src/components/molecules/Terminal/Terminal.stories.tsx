import type { Meta, StoryObj } from "@storybook/react-vite";

import { useState } from "react";

import { Terminal } from "./Terminal";
import type { TerminalLine } from "./Terminal.types";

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
function Echo() {
  const [lines, setLines] = useState<TerminalLine[]>([
    { id: 0, kind: "dim", content: "Type a command and press Enter." },
  ]);
  return (
    <Terminal
      lines={lines}
      style={{ height: 200 }}
      onCommand={(command) =>
        setLines((before) => [
          ...before,
          { id: before.length, kind: "command", content: command },
          { id: before.length + 1, content: `${command}: done` },
        ])
      }
    />
  );
}

export const Interactive: Story = { render: () => <Echo /> };
export const WithMaxHeight: Story = {
  args: {
    maxHeight: "12rem",
    lines: Array.from({ length: 40 }, (_, index) => ({
      id: index,
      kind: index % 5 === 0 ? ("command" as const) : ("dim" as const),
      content: `line ${index + 1}: reading the pond`,
    })),
    onCommand: () => undefined,
  },
};
