import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  Button,
  CopyIcon,
  EllipsisIcon,
  FolderIcon,
  IconButton,
  TrashIcon,
} from "@/components/atoms";

import { DropdownMenu } from "./DropdownMenu";

const meta = {
  title: "Molecules/DropdownMenu",
  component: DropdownMenu,
  args: {
    label: "Slot 1",
    trigger: (
      <IconButton variant="outline" label="More" icon={<EllipsisIcon />} />
    ),
    items: [
      { label: "Duplicate", icon: <CopyIcon />, shortcut: "Ctrl D" },
      { label: "Move to folder", icon: <FolderIcon />, disabled: true },
      { type: "separator" },
      { label: "Delete", icon: <TrashIcon />, danger: true },
    ],
  },
} satisfies Meta<typeof DropdownMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Open: Story = {
  args: { defaultOpen: true },
  tags: ["!autodocs"],
};
export const WithChoices: Story = {
  tags: ["!autodocs"],
  args: {
    defaultOpen: true,
    label: "View",
    trigger: <Button variant="secondary">View</Button>,
    items: [
      { type: "heading", label: "Show" },
      { label: "Finished", checked: true },
      { label: "Not started", checked: false },
      { type: "heading", label: "Elsewhere" },
      {
        label: "Read the guide, which is longer than it looks",
        href: "#guide",
      },
    ],
  },
};
