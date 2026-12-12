import type { Meta, StoryObj } from "@storybook/react-vite";

import { FolderIcon } from "@/components/atoms/Icon";

import { Tag } from "./Tag";

const meta = {
  title: "Atoms/Tag",
  component: Tag,
  args: { children: "Roguelike" },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

const ignore = () => undefined;

export const Default: Story = {};
export const Toned: Story = { args: { tone: "accent", children: "React" } };
export const WithIcon: Story = { args: { icon: <FolderIcon size="1em" /> } };
export const Removable: Story = { args: { onRemove: ignore } };
export const LongText: Story = {
  args: {
    onRemove: ignore,
    children: "Turn-based tactical card-battling roguelike",
  },
  decorators: [
    (Story) => (
      <div className="sb-narrow">
        <Story />
      </div>
    ),
  ],
};
