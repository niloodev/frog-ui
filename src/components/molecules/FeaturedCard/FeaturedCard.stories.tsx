import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button, PlayIcon, ProgressBar } from "@/components/atoms";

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
