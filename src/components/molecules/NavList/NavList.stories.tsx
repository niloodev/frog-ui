import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  CheckIcon,
  ClockIcon,
  FileIcon,
  FolderIcon,
  ImageIcon,
  PlayIcon,
} from "@/components/atoms";

import { NavList } from "./NavList";

const meta = {
  title: "Molecules/NavList",
  component: NavList,
  args: {
    label: "Library",
    activeId: "all",
    sections: [
      {
        items: [
          { id: "all", label: "Library", icon: <FolderIcon />, count: 9 },
          { id: "watching", label: "Watching", icon: <PlayIcon />, count: 5 },
          { id: "backlog", label: "Backlog", icon: <ClockIcon />, count: 1 },
          { id: "done", label: "Completed", icon: <CheckIcon />, count: 3 },
        ],
      },
      {
        label: "Types",
        items: [
          {
            id: "series",
            label: "Series",
            icon: <FileIcon />,
            tone: "success",
          },
          { id: "film", label: "Film", icon: <ImageIcon />, tone: "info" },
        ],
      },
    ],
  },
} satisfies Meta<typeof NavList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  decorators: [
    (Story) => (
      <div className="sb-narrow">
        <Story />
      </div>
    ),
  ],
};
