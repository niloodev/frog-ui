import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  IconButton,
  MinusIcon,
  SquareIcon,
  StatusDot,
  Text,
  XIcon,
} from "@/components/atoms";

import { Window } from "./Window";

const meta = {
  title: "Molecules/Window",
  component: Window,
  args: { title: "bash: ~/library", children: "9 titles mounted." },
} satisfies Meta<typeof Window>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Complete: Story = {
  args: {
    active: true,
    aside: (
      <StatusDot tone="success" live>
        Online
      </StatusDot>
    ),
    footer: (
      <>
        <span>main</span>
        <span>UTF-8</span>
      </>
    ),
    children: <Text>The active window has a lit border.</Text>,
  },
};
export const LongTitle: Story = {
  args: {
    title: "bash: ~/projects/retro/library/backups/2026/december/first-week",
  },
};
export const WithoutFrame: Story = {
  args: {
    title: "Vee",
    titlebarProps: { flush: true, dots: false },
    aside: (
      <div>
        <IconButton label="Minimize" icon={<MinusIcon />} />
        <IconButton label="Maximize" icon={<SquareIcon />} />
        <IconButton label="Close" icon={<XIcon />} />
      </div>
    ),
  },
};
