import type { Meta, StoryObj } from "@storybook/react-vite";

import { BootLog } from "./BootLog";

const meta = {
  title: "Molecules/BootLog",
  component: BootLog,
  args: {
    prompt: ">",
    lines: [
      "booting frog_ ...... ok",
      "mounting library ...... ok",
      "loading covers ...... ok",
      "ready_",
    ],
  },
} satisfies Meta<typeof BootLog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithoutReserve: Story = { args: { reserve: false } };
