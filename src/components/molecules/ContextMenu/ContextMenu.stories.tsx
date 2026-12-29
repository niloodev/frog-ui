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
export const Tall: Story = {
  args: {
    items: [
      ...Array.from({ length: 12 }, (_, index) => ({
        label: `Move to shelf ${index + 1}`,
      })),
      { type: "separator" as const },
      { label: "Delete", danger: true },
    ],
    children: (
      <Card title="Slot 1" style={{ height: "80vh" }}>
        A menu taller than the room beside the pointer slides until it fits.
      </Card>
    ),
  },
};
export const ByWhatIsPressed: Story = {
  args: {
    label: (target) => target.closest("button")?.textContent ?? "Shelf",
    items: (target) => {
      const tape = target.closest("button")?.textContent;
      if (target.closest("p")) return null;
      return tape
        ? [{ label: `Play ${tape}` }, { label: "Remove", danger: true }]
        : [{ label: "Sort the shelf" }];
    },
    children: (
      <Card title="Shelf" description="The text keeps the menu of the browser.">
        <Button size="sm">Kelp</Button>{" "}
        <Button size="sm" variant="secondary">
          Low Tide
        </Button>
      </Card>
    ),
  },
};
