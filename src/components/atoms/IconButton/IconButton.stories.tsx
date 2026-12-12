import type { Meta, StoryObj } from "@storybook/react-vite";

import { SearchIcon, SettingsIcon, TrashIcon } from "@/components/atoms/Icon";

import { IconButton } from "./IconButton";

const meta = {
  title: "Atoms/IconButton",
  component: IconButton,
  args: { label: "Settings", icon: <SettingsIcon /> },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Ghost: Story = {};
export const Outline: Story = { args: { variant: "outline" } };
export const Solid: Story = { args: { variant: "solid" } };
export const Pressed: Story = { args: { pressed: true } };
export const Disabled: Story = { args: { disabled: true } };

export const Sizes: Story = {
  render: () => (
    <div className="sb-row">
      <IconButton
        label="Search"
        icon={<SearchIcon />}
        size="sm"
        variant="outline"
      />
      <IconButton
        label="Settings"
        icon={<SettingsIcon />}
        size="md"
        variant="outline"
      />
      <IconButton
        label="Delete"
        icon={<TrashIcon />}
        size="lg"
        variant="outline"
      />
    </div>
  ),
};
