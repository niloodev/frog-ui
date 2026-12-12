import type { Meta, StoryObj } from "@storybook/react-vite";

import { SearchField } from "./SearchField";

const meta = {
  title: "Molecules/SearchField",
  component: SearchField,
  args: { label: "Search", placeholder: "Search your library" },
  decorators: [
    (Story) => (
      <div className="sb-stack">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SearchField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithShortcut: Story = { args: { shortcut: ["Ctrl", "K"] } };
export const Filled: Story = { args: { defaultValue: "moth racer" } };
