import type { Meta, StoryObj } from "@storybook/react-vite";

import { IconButton, SettingsIcon } from "@/components/atoms";
import { Dialog } from "@/components/molecules/Dialog";

import { Tooltip } from "./Tooltip";

const meta = {
  title: "Molecules/Tooltip",
  component: Tooltip,
  args: {
    content: "Change the phosphor and the scanlines",
    children: (
      <IconButton variant="outline" label="Screen" icon={<SettingsIcon />} />
    ),
  },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Below: Story = { args: { side: "bottom", delay: 0 } };
export const InADialog: Story = {
  tags: ["!autodocs"],
  decorators: [
    (Story) => (
      <Dialog defaultOpen title="Screen">
        <Story />
      </Dialog>
    ),
  ],
};
