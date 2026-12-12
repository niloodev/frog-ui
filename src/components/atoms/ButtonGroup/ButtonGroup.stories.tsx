import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "@/components/atoms/Button";

import { ButtonGroup } from "./ButtonGroup";

const meta = {
  title: "Atoms/ButtonGroup",
  component: ButtonGroup,
  args: {
    label: "Zoom",
    children: (
      <>
        <Button variant="secondary">Fit</Button>
        <Button variant="secondary">100%</Button>
        <Button variant="secondary">200%</Button>
      </>
    ),
  },
} satisfies Meta<typeof ButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Spaced: Story = {};
export const Attached: Story = { args: { attached: true } };
