import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button, FrogMark, TriangleAlertIcon } from "@/components/atoms";

import { EmptyState } from "./EmptyState";

const meta = {
  title: "Molecules/EmptyState",
  component: EmptyState,
  args: {
    art: <FrogMark size={72} />,
    title: "No saves yet",
    children: "They show up here after the first hour of play.",
    action: <Button>Start a game</Button>,
  },
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Outlined: Story = { args: { outlined: true } };
export const OnlyATitle: Story = {
  args: { art: undefined, children: undefined, action: undefined },
};
export const LongText: Story = {
  args: {
    title: "Nothing in the pond is called supercalifragilisticexpialidocious",
    children:
      "Try fewer letters, another spelling, or clear the filters to see everything that lives here, including the ones that only come out at night.",
  },
};

export const AsAnError: Story = {
  args: {
    title: "The library did not load",
    tone: "danger",
    art: <TriangleAlertIcon />,
    action: <Button variant="secondary">Try again</Button>,
    children: "Check the disk and try again.",
  },
};
