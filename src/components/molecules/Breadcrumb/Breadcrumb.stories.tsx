import type { Meta, StoryObj } from "@storybook/react-vite";

import { FolderIcon } from "@/components/atoms";

import { Breadcrumb } from "./Breadcrumb";

const meta = {
  title: "Molecules/Breadcrumb",
  component: Breadcrumb,
  args: {
    items: [
      { label: "Pond", href: "#pond", icon: <FolderIcon /> },
      { label: "Saves", href: "#saves" },
      { label: "Slot 1" },
    ],
  },
} satisfies Meta<typeof Breadcrumb>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Deep: Story = {
  args: {
    max: 4,
    items: [
      { label: "Pond", href: "#1" },
      { label: "North", href: "#2" },
      { label: "Reeds", href: "#3" },
      { label: "Tall ones", href: "#4" },
      { label: "Saves", href: "#5" },
      { label: "Slot 1" },
    ],
  },
};
export const LongNames: Story = {
  args: {
    items: [
      { label: "A folder that somebody named in one breath", href: "#1" },
      { label: "supercalifragilisticexpialidocious-and-then-some" },
    ],
  },
};
