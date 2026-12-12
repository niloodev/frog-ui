import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "@/components/atoms/Button";

import { Stack } from "./Stack";

const meta = {
  title: "Atoms/Stack",
  component: Stack,
  args: {
    children: (
      <>
        <Button>First</Button>
        <Button variant="secondary">Second</Button>
        <Button variant="secondary">Third</Button>
      </>
    ),
  },
} satisfies Meta<typeof Stack>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Column: Story = { args: { align: "start" } };
export const Row: Story = { args: { direction: "row", gap: 3 } };
export const Between: Story = {
  args: { direction: "row", justify: "between" },
};
