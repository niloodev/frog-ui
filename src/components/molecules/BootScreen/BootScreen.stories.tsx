import type { Meta, StoryObj } from "@storybook/react-vite";

import { useState } from "react";

import { Logo } from "@/components/molecules/Logo";

import { BootScreen } from "./BootScreen";

const meta = {
  title: "Molecules/BootScreen",
  component: BootScreen,
  args: {
    title: <Logo name="frog-ui" size="xl" />,
    lines: [
      "frog bios v0.1.0",
      "checking 640K of memory... ok",
      "mounting /dev/pond",
      "warming up the tube",
      "ready",
    ],
    onEnter: () => undefined,
  },
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof BootScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { style: { minHeight: "32rem" } } };
export const Fullscreen: Story = {
  args: { fullscreen: true },
  render: function Restart(args) {
    const [round, setRound] = useState(0);
    return (
      <BootScreen key={round} {...args} onEnter={() => setRound(round + 1)} />
    );
  },
};
export const Quick: Story = {
  args: { interval: 0, delay: 0, style: { minHeight: "32rem" } },
};
export const LongLines: Story = {
  args: {
    style: { minHeight: "32rem" },
    lines: [
      "mounting /home/frog/projects/retro/library/backups/2026/december/first-week/archive.tar",
      "a-very-long-word-without-any-space-that-has-to-break-somewhere-in-the-line",
      "ready",
    ],
  },
};
export const NoLines: Story = {
  args: { lines: [], style: { minHeight: "24rem" } },
};
