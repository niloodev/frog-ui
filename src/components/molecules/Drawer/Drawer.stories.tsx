import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "@/components/atoms";
import { InfoRow } from "@/components/molecules/InfoRow";

import { Drawer } from "./Drawer";

const meta = {
  title: "Molecules/Drawer",
  component: Drawer,
  args: {
    trigger: <Button variant="secondary">Details</Button>,
    title: "Slot 1",
    description: "Played yesterday",
    children: (
      <>
        <InfoRow variant="plain" label="Time" value="11 h" />
        <InfoRow variant="plain" label="Place" value="Old mill" />
      </>
    ),
    footer: (close) => <Button onClick={close}>Continue</Button>,
  },
} satisfies Meta<typeof Drawer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Right: Story = {
  args: { defaultOpen: true },
  tags: ["!autodocs"],
};
export const Left: Story = {
  args: { defaultOpen: true, side: "left", size: "sm" },
  tags: ["!autodocs"],
};
export const Bottom: Story = {
  args: { defaultOpen: true, side: "bottom" },
  tags: ["!autodocs"],
};
