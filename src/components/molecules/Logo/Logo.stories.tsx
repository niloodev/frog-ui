import type { Meta, StoryObj } from "@storybook/react-vite";

import { tracePixels } from "@/tools";

import { Logo } from "./Logo";

const meta = {
  title: "Molecules/Logo",
  component: Logo,
  args: { name: "FROG-UI" },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: "grid", gap: 20, justifyItems: "start" }}>
      <Logo {...args} size="sm" />
      <Logo {...args} size="md" />
      <Logo {...args} size="lg" name="FROG" />
      <Logo {...args} size="xl" name="FROG" />
    </div>
  ),
};
export const Opening: Story = { args: { size: "xl" } };
const PLAY = [
  "+*     ",
  "+***   ",
  "+***** ",
  "+******",
  "+****--",
  "+**--  ",
  "+-     ",
];

export const OwnMark: Story = {
  args: {
    size: "xl",
    name: "VEE",
    mark: (
      <svg viewBox="0 0 7 7" shapeRendering="crispEdges" aria-hidden="true">
        <path fill="currentColor" d={tracePixels(PLAY, "*")} />
        <path fill="var(--frog-text-strong)" d={tracePixels(PLAY, "+")} />
        <path fill="var(--frog-accent-deep)" d={tracePixels(PLAY, "-")} />
      </svg>
    ),
  },
};
