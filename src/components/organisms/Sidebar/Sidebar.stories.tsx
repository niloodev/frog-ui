import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  ClockIcon,
  FolderIcon,
  FrogMark,
  InboxIcon,
  LogOutIcon,
  SettingsIcon,
} from "@/components/atoms";
import { Logo, UserMenu } from "@/components/molecules";

import { Sidebar } from "./Sidebar";

const meta = {
  title: "Organisms/Sidebar",
  component: Sidebar,
  args: {
    label: "Pond",
    activeId: "inbox",
    sections: [
      {
        items: [
          { id: "inbox", label: "Inbox", icon: <InboxIcon />, count: 4 },
          { id: "saves", label: "Saves", icon: <FolderIcon />, count: 12 },
          { id: "history", label: "History", icon: <ClockIcon /> },
        ],
      },
      {
        label: "Machine",
        items: [{ id: "settings", label: "Settings", icon: <SettingsIcon /> }],
      },
    ],
    header: (collapsed) => (
      <div style={{ display: "flex", alignItems: "center", height: "2rem" }}>
        {collapsed ? <FrogMark size={28} /> : <Logo name="POND" size="sm" />}
      </div>
    ),
    footer: (collapsed) => (
      <UserMenu
        compact={collapsed}
        name="Ines Prado"
        detail="on this machine"
        side="top"
        items={[{ label: "Sign out", icon: <LogOutIcon /> }]}
      />
    ),
  },
  decorators: [
    (Story) => (
      <div style={{ height: "30rem" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Sidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Collapsible: Story = { args: { collapsible: true } };
export const OnlyIcons: Story = {
  args: { collapsible: true, defaultCollapsed: true },
};
export const OnlyPlaces: Story = {
  args: { header: undefined, footer: undefined },
};
