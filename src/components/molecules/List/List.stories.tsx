import type { Meta, StoryObj } from "@storybook/react-vite";

import { List } from "./List";

const meta = {
  title: "Molecules/List",
  component: List,
  args: {
    items: [
      "Reads saves from any folder",
      "Keeps three copies of each one",
      "Works without internet",
    ],
  },
} satisfies Meta<typeof List>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Caret: Story = {};
export const Dot: Story = { args: { marker: "dot" } };
export const Numbers: Story = { args: { marker: "number" } };
export const TwelveSteps: Story = {
  args: {
    marker: "number",
    items: Array.from({ length: 12 }, (_, index) => `Step ${index + 1}`),
  },
};
export const LongText: Story = {
  args: {
    items: [
      "A long point that needs more than one line to say what it has to say, so you can see how the second line is aligned.",
      "A short one",
    ],
  },
  decorators: [
    (Story) => (
      <div className="sb-narrow">
        <Story />
      </div>
    ),
  ],
};
