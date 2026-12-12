import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import { Button, Input, Text } from "@/components/atoms";

import { Dialog } from "./Dialog";

const meta = {
  title: "Molecules/Dialog",
  component: Dialog,
  args: {
    trigger: <Button>Rename save</Button>,
    title: "Rename save",
    description: "Only you see this name.",
    children: <Input label="Name" defaultValue="Slot 1" />,
    footer: (close) => (
      <>
        <Button variant="secondary" onClick={close}>
          Cancel
        </Button>
        <Button onClick={close}>Rename</Button>
      </>
    ),
  },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Open: Story = {
  args: { defaultOpen: true },
  tags: ["!autodocs"],
};
export const LongContent: Story = {
  tags: ["!autodocs"],
  args: {
    defaultOpen: true,
    size: "sm",
    title: "What changed in this version of the pond",
    description: "Four months of small things.",
    footer: (close) => <Button onClick={close}>Got it</Button>,
    children: Array.from({ length: 24 }, (_, index) => (
      <Text key={index}>
        Line {index + 1}. The reeds are taller and the water is warmer.
      </Text>
    )),
  },
};
export const OnlyATitle: Story = {
  tags: ["!autodocs"],
  args: {
    defaultOpen: true,
    title: "Saved",
    description: undefined,
    children: undefined,
    footer: undefined,
  },
};
function Unsaved() {
  const [open, setOpen] = useState(true);
  return (
    <Dialog
      open={open}
      title="You have not saved"
      description="Escape does nothing here: the app wants an answer."
      footer={<Button onClick={() => setOpen(false)}>Discard</Button>}
    />
  );
}

export const ThatStays: Story = {
  render: () => <Unsaved />,
  tags: ["!autodocs"],
};
