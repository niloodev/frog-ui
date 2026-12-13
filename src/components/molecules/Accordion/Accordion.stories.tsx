import type { Meta, StoryObj } from "@storybook/react-vite";

import { ClockIcon, FolderIcon } from "@/components/atoms";

import { Accordion } from "./Accordion";

const meta = {
  title: "Molecules/Accordion",
  component: Accordion,
  args: {
    defaultValue: ["save"],
    items: [
      {
        id: "save",
        title: "Where do my saves go?",
        content: "They stay on this machine until you say otherwise.",
      },
      {
        id: "night",
        title: "Why is it open at night?",
        content: "Most frogs are.",
      },
      {
        id: "closed",
        title: "Can I swim in the north pond?",
        content: "Not until spring.",
        disabled: true,
      },
    ],
  },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const OneAtATime: Story = { args: { single: true } };
export const WithIcons: Story = {
  args: {
    items: [
      { id: "a", icon: <FolderIcon />, title: "Folders", content: "Three." },
      { id: "b", icon: <ClockIcon />, title: "History", content: "Since May." },
    ],
    defaultValue: [],
  },
};
export const LongText: Story = {
  args: {
    defaultValue: ["long"],
    items: [
      {
        id: "long",
        title:
          "What happens to a save that nobody has opened in the last eleven years?",
        content: "Nothing. ".repeat(60),
      },
    ],
  },
};
