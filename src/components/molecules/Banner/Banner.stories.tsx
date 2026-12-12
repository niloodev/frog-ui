import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button, Link } from "@/components/atoms";

import { Banner } from "./Banner";

const meta = {
  title: "Molecules/Banner",
  component: Banner,
  args: {
    children: "The pond closes for cleaning on Sunday.",
    action: <Link href="#hours">See the hours</Link>,
  },
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Banner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Dismissible: Story = {
  args: {
    tone: "warning",
    children: "You are offline. Changes wait on this machine.",
    action: (
      <Button size="sm" variant="secondary">
        Try again
      </Button>
    ),
    onDismiss: () => undefined,
  },
};
export const LongText: Story = {
  args: {
    tone: "danger",
    children:
      "Saves from before 1998 stop opening in January. Open each one once to bring it along, or export them all from the settings.",
    onDismiss: () => undefined,
  },
};
export const OnlyText: Story = {
  args: { tone: "success", icon: null, action: undefined },
};
