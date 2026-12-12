import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button, PlayIcon } from "@/components/atoms";

import { SectionHead } from "./SectionHead";

const meta = {
  title: "Molecules/SectionHead",
  component: SectionHead,
  args: { title: "Continue watching" },
} satisfies Meta<typeof SectionHead>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Complete: Story = { args: { icon: <PlayIcon />, count: 5 } };
export const WithAction: Story = {
  args: {
    action: (
      <Button variant="ghost" size="sm">
        See all
      </Button>
    ),
  },
};
