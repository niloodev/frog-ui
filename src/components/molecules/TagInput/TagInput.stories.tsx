import type { Meta, StoryObj } from "@storybook/react-vite";

import { TagInput } from "./TagInput";

const meta = {
  title: "Molecules/TagInput",
  component: TagInput,
  args: { label: "Tags", placeholder: "Type and press Enter" },
  decorators: [
    (Story) => (
      <div className="sb-stack">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof TagInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Filled: Story = {
  args: { defaultValue: ["puzzle", "two players", "rainy day"] },
};
export const UpToThree: Story = {
  args: { max: 3, defaultValue: ["puzzle"], hint: "Commas work too" },
};
export const LongTag: Story = {
  args: {
    defaultValue: [
      "a very long tag that somebody typed without ever stopping to breathe",
    ],
  },
};
export const WithError: Story = { args: { error: "Add one tag at least" } };
export const Disabled: Story = {
  args: { disabled: true, defaultValue: ["puzzle"] },
};

export const WithSuggestions: Story = {
  args: {
    defaultValue: ["Horror"],
    suggestions: ["Horror", "Action", "Puzzle", "Platformer", "Visual novel"],
  },
};
