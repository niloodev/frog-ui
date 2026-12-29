import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  Badge,
  EllipsisIcon,
  IconButton,
  PlayIcon,
  ProgressBar,
  Rating,
} from "@/components/atoms";

import { PosterCard } from "./PosterCard";

const meta = {
  title: "Molecules/PosterCard",
  component: PosterCard,
  args: { title: "The Expanse", subtitle: "2015, Sci-fi" },
} satisfies Meta<typeof PosterCard>;

export default meta;
type Story = StoryObj<typeof meta>;

const narrow: Story["decorators"] = [
  (Story) => (
    <div style={{ width: 200 }}>
      <Story />
    </div>
  ),
];

export const Default: Story = { decorators: narrow };
export const Complete: Story = {
  decorators: narrow,
  args: {
    badge: <Badge tone="success">Watching</Badge>,
    corner: <PlayIcon />,
    footer: (
      <ProgressBar
        aria-label="Episodes"
        value={7}
        max={24}
        size="sm"
        segments={12}
      />
    ),
    onSelect: () => undefined,
  },
};
export const WithAction: Story = {
  decorators: narrow,
  args: {
    title: "The Extraordinarily Long Title of a Podcast",
    corner: <PlayIcon />,
    action: <IconButton size="sm" label="More" icon={<EllipsisIcon />} />,
    onSelect: () => undefined,
  },
};
export const OtherTone: Story = {
  decorators: narrow,
  args: {
    title: "Darknet Diaries",
    subtitle: "Podcast",
    tone: "highlight",
    footer: <Rating label="Rating" value={4} readOnly size="sm" />,
  },
};
export const LongTitle: Story = {
  decorators: narrow,
  args: {
    title: "The Extraordinarily Long Title of a Podcast",
    subtitle: "Podcast with a long description",
  },
};

export const OwnColor: Story = {
  decorators: narrow,
  args: { color: "#a06bff", onSelect: () => undefined },
};
export const DarkColor: Story = {
  decorators: narrow,
  args: {
    title: "Hollow Deep",
    subtitle: "Native",
    color: "#2a0a4a",
    corner: <PlayIcon />,
    onSelect: () => undefined,
  },
};
