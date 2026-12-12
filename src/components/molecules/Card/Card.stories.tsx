import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  Button,
  FolderIcon,
  IconButton,
  EllipsisIcon,
} from "@/components/atoms";

import { Card } from "./Card";

const meta = {
  title: "Molecules/Card",
  component: Card,
  args: {
    title: "Backups",
    description: "The last one was 2 hours ago.",
    children: "248 saves, 1.2 GB.",
  },
  decorators: [
    (Story) => (
      <div className="sb-stack">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Complete: Story = {
  args: {
    icon: <FolderIcon />,
    tone: "info",
    action: (
      <IconButton label="More options" icon={<EllipsisIcon />} size="sm" />
    ),
    footer: <Button size="sm">Back up now</Button>,
  },
};
export const AsLink: Story = { args: { href: "#backups" } };
export const Slide: Story = { args: { interactive: "slide" } };
export const Interactive: Story = {
  args: { interactive: true, tone: "accent" },
};
