import type { Meta, StoryObj } from "@storybook/react-vite";

import { LogOutIcon, SettingsIcon } from "@/components/atoms";

import { UserMenu } from "./UserMenu";

const meta = {
  title: "Molecules/UserMenu",
  component: UserMenu,
  args: {
    name: "Ines Prado",
    detail: "ines@example.com",
    status: "online",
    items: [
      { label: "Settings", icon: <SettingsIcon /> },
      { type: "separator" },
      { label: "Sign out", icon: <LogOutIcon /> },
    ],
  },
  decorators: [
    (Story) => (
      <div className="sb-narrow">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UserMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Compact: Story = { args: { compact: true } };
export const LongName: Story = {
  args: {
    name: "Maximiliana Wolfeschlegelsteinhausen",
    detail: "someone.with.a.long.address@example.com",
    status: undefined,
  },
};
