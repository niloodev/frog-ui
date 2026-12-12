import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect } from "react";

import { Button } from "@/components/atoms";

import { Toaster } from "./Toaster";
import { toast } from "./Toaster.store";
import type { ToasterProps, ToastOptions } from "./Toaster.types";

const meta = {
  title: "Molecules/Toaster",
  component: Toaster,
} satisfies Meta<typeof Toaster>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="sb-row">
      <Button
        onClick={() =>
          toast({
            tone: "success",
            title: "Saved",
            description: "Slot 1, eleven hours in.",
          })
        }
      >
        Save
      </Button>
      <Button
        variant="secondary"
        onClick={() =>
          toast({
            title: "Slot 1 deleted",
            action: { label: "Undo", onClick: () => toast("It is back") },
          })
        }
      >
        Delete
      </Button>
      <Toaster {...args} />
    </div>
  ),
};

const MESSAGES: ToastOptions[] = [
  { tone: "success", title: "Saved", duration: Infinity },
  {
    tone: "danger",
    title: "Could not reach the pond",
    description: "The save is still here. It will try again by itself.",
    action: { label: "Try now", onClick: () => undefined },
  },
  { tone: "warning", title: "Two saves left", duration: Infinity },
];

function Filled(props: ToasterProps) {
  useEffect(() => {
    MESSAGES.forEach((message) => toast(message));
    return () => toast.dismiss();
  }, []);
  return <Toaster {...props} />;
}

export const Filling: Story = {
  render: (args) => <Filled {...args} />,
  tags: ["!autodocs"],
};
export const OnTop: Story = {
  args: { placement: "top-center" },
  render: (args) => <Filled {...args} />,
  tags: ["!autodocs"],
};
