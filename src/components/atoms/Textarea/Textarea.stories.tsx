import type { Meta, StoryObj } from "@storybook/react-vite";

import { Textarea } from "./Textarea";

const meta = {
  title: "Atoms/Textarea",
  component: Textarea,
  args: { label: "Field notes", placeholder: "What did the pond say?" },
  decorators: [
    (Story) => (
      <div className="sb-stack">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithCount: Story = {
  args: { showCount: true, maxLength: 140, defaultValue: "Three frogs awake." },
};
export const GrowsWithTheText: Story = {
  args: {
    autoGrow: true,
    rows: 2,
    defaultValue: "Line one.\nLine two.\nLine three.\nLine four.\nLine five.",
  },
};
export const WithError: Story = {
  args: { error: "Write at least one line", defaultValue: "" },
};
export const Disabled: Story = {
  args: { disabled: true, defaultValue: "The pond is closed." },
};
