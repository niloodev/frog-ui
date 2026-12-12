import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "@/components/atoms";

import { AlertDialog } from "./AlertDialog";

const meta = {
  title: "Molecules/AlertDialog",
  component: AlertDialog,
  args: {
    trigger: <Button variant="danger">Delete save</Button>,
    tone: "danger",
    title: "Delete Slot 1?",
    description: "Eleven hours go with it. There is no way back.",
    confirmLabel: "Delete save",
    cancelLabel: "Keep it",
  },
} satisfies Meta<typeof AlertDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Open: Story = {
  args: { defaultOpen: true },
  tags: ["!autodocs"],
};
export const Warning: Story = {
  tags: ["!autodocs"],
  args: {
    defaultOpen: true,
    tone: "warning",
    title: "Leave without saving?",
    description: undefined,
    confirmLabel: "Leave",
    cancelLabel: "Stay",
  },
};
export const TakesAWhile: Story = {
  args: {
    onConfirm: () => new Promise((resolve) => setTimeout(resolve, 1500)),
  },
};
