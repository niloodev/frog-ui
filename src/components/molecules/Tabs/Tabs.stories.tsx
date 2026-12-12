import type { Meta, StoryObj } from "@storybook/react-vite";

import { ClockIcon, PlayIcon, SettingsIcon, Text } from "@/components/atoms";

import { Tabs } from "./Tabs";

const meta = {
  title: "Molecules/Tabs",
  component: Tabs,
  args: {
    label: "Save file",
    items: [
      {
        value: "play",
        label: "Play",
        icon: <PlayIcon />,
        content: <Text>Slot 1, The Deep Well.</Text>,
      },
      {
        value: "history",
        label: "History",
        icon: <ClockIcon />,
        count: 12,
        content: <Text>Twelve sessions this month.</Text>,
      },
      {
        value: "options",
        label: "Options",
        icon: <SettingsIcon />,
        content: <Text>Nothing to change here.</Text>,
      },
      { value: "cloud", label: "Cloud", disabled: true, content: null },
    ],
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Line: Story = {};
export const Folder: Story = { args: { variant: "folder" } };
export const FirstOff: Story = {
  args: {
    items: [
      { value: "cloud", label: "Cloud", disabled: true, content: null },
      { value: "my saves", label: "My saves", content: <Text>Slot 1.</Text> },
    ],
  },
};
