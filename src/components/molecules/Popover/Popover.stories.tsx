import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button, Switch, Text } from "@/components/atoms";

import { Popover } from "./Popover";

const meta = {
  title: "Molecules/Popover",
  component: Popover,
  args: {
    trigger: <Button variant="secondary">Screen</Button>,
    title: "Screen",
    children: <Switch label="Scanlines" defaultChecked />,
  },
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Open: Story = {
  args: { defaultOpen: true },
  tags: ["!autodocs"],
};
export const OnlyText: Story = {
  tags: ["!autodocs"],
  args: {
    defaultOpen: true,
    title: undefined,
    "aria-label": "About the pond",
    children: (
      <Text>
        The pond is three frogs deep. Nobody has touched the bottom, though a
        few have said they did.
      </Text>
    ),
  },
};
