import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  Button,
  EllipsisIcon,
  IconButton,
  PlayIcon,
  ProgressBar,
} from "@/components/atoms";

import { FeaturedCard } from "./FeaturedCard";

const meta = {
  title: "Molecules/FeaturedCard",
  component: FeaturedCard,
  args: {
    title: "The Expanse",
    kind: "Series",
    caption: "S3 E7",
    icon: <PlayIcon />,
  },
  decorators: [
    (Story) => (
      <div className="sb-stack">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FeaturedCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithProgressAndAction: Story = {
  args: {
    action: <Button size="sm">Resume</Button>,
    children: (
      <ProgressBar
        aria-label="Episodes"
        value={7}
        max={24}
        valueText="7 / 24 eps"
        size="sm"
      />
    ),
  },
};
export const OtherTone: Story = {
  args: { title: "Darknet Diaries", kind: "Podcast", tone: "highlight" },
};

export const OpensAsALink: Story = {
  args: { href: "#signal-lost", color: "#a06bff" },
};
export const WithPicture: Story = {
  args: {
    src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 2'%3E%3Crect width='4' height='2' fill='%23f2f2f2'/%3E%3Crect width='2' height='2' fill='%2399c2ff'/%3E%3C/svg%3E",
  },
};
export const DarkColor: Story = {
  args: {
    title: "Hollow Deep",
    kind: "Series",
    color: "#2a0a4a",
    href: "#hollow-deep",
  },
};
export const WithSmallAction: Story = {
  args: {
    href: "#the-expanse",
    action: <IconButton size="sm" label="More" icon={<EllipsisIcon />} />,
  },
};
export const LongFacts: Story = {
  args: {
    kind: "Documentary series",
    caption: "Super Nintendo Entertainment System, 1994, two players",
    action: <IconButton size="sm" label="More" icon={<EllipsisIcon />} />,
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 300 }}>
        <Story />
      </div>
    ),
  ],
};
