import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  Button,
  FolderIcon,
  InboxIcon,
  PlusIcon,
  SettingsIcon,
} from "@/components/atoms";

import { CommandPalette } from "./CommandPalette";

const meta = {
  title: "Organisms/CommandPalette",
  component: CommandPalette,
  args: {
    trigger: <Button variant="secondary">Find anything</Button>,
    items: [
      {
        id: "inbox",
        label: "Inbox",
        group: "Places",
        icon: <InboxIcon />,
        href: "#inbox",
      },
      {
        id: "saves",
        label: "Saves",
        group: "Places",
        icon: <FolderIcon />,
        href: "#saves",
        note: "12 on this machine",
      },
      {
        id: "new",
        label: "New save",
        group: "Actions",
        icon: <PlusIcon />,
        shortcut: ["Ctrl", "N"],
      },
      {
        id: "settings",
        label: "Open settings",
        group: "Actions",
        icon: <SettingsIcon />,
        keywords: ["theme", "phosphor"],
      },
    ],
  },
} satisfies Meta<typeof CommandPalette>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Open: Story = {
  args: { defaultOpen: true },
  tags: ["!autodocs"],
};
export const Many: Story = {
  tags: ["!autodocs"],
  args: {
    defaultOpen: true,
    items: Array.from({ length: 400 }, (_, index) => ({
      id: `frog-${index}`,
      label: `Frog number ${index + 1}, who has a long name and a longer story`,
      group: index < 20 ? "Awake" : "Asleep",
      note: "Somewhere in the reeds, not far from the old mill",
    })),
  },
};
