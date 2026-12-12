import type { Meta, StoryObj } from "@storybook/react-vite";

import { Heading } from "./Heading";

const meta = {
  title: "Atoms/Heading",
  component: Heading,
  args: { children: "Continue watching" },
} satisfies Meta<typeof Heading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Display: Story = {
  args: { size: "display", glow: true, cursor: true, children: "VEE" },
};
export const Prompt: Story = {
  args: { prompt: "$", glow: true, children: "whoami" },
};
export const WithCursor: Story = { args: { level: 1, cursor: true } };

export const Sizes: Story = {
  render: () => (
    <div className="sb-stack">
      <Heading size="xl">Extra large</Heading>
      <Heading size="lg">Large</Heading>
      <Heading size="md">Medium</Heading>
      <Heading size="sm">Small</Heading>
    </div>
  ),
};

export const LongText: Story = {
  args: {
    children: "The Extraordinarily Long Title of a Podcast Nobody Can Remember",
  },
};
