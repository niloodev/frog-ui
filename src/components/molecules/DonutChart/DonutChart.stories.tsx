import type { Meta, StoryObj } from "@storybook/react-vite";

import { DonutChart } from "./DonutChart";

const meta = {
  title: "Molecules/DonutChart",
  component: DonutChart,
  args: {
    title: "What we watch",
    totalLabel: "titles",
    parts: [
      { label: "Series", value: 42 },
      { label: "Film", value: 28 },
      { label: "Podcast", value: 14 },
      { label: "Book", value: 9 },
    ],
  },
} satisfies Meta<typeof DonutChart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const ManyParts: Story = {
  args: {
    parts: ["Series", "Film", "Podcast", "Book", "Game", "Comic", "Song"].map(
      (label, index) => ({ label, value: 40 - index * 6 }),
    ),
  },
};
export const OnePart: Story = {
  args: { parts: [{ label: "Series", value: 42 }] },
};
export const Empty: Story = { args: { parts: [] } };
