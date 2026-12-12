import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "@/components/atoms";
import { Card } from "@/components/molecules/Card";
import { PosterCard } from "@/components/molecules/PosterCard";

import { ContextMenu } from "./ContextMenu";

const meta = {
  title: "Molecules/ContextMenu",
  component: ContextMenu,
  args: {
    label: "Slot 1",
    items: [
      { label: "Duplicate" },
      { type: "separator" },
      { label: "Delete", danger: true },
    ],
    children: (
      <Card title="Slot 1" description="Right click, or press the menu key.">
        <Button size="sm">Continue</Button>
      </Card>
    ),
  },
  decorators: [
    (Story) => (
      <div className="sb-stack">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ContextMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Off: Story = { args: { disabled: true } };
export const OverAButton: Story = {
  args: {
    children: (
      <PosterCard title="Slot 1" subtitle="11 h" onSelect={() => undefined} />
    ),
  },
};
