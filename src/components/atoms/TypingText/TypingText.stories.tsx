import type { Meta, StoryObj } from "@storybook/react-vite";

import { TypingText } from "./TypingText";

const meta = {
  title: "Atoms/TypingText",
  component: TypingText,
  args: { text: "Mounting library, please wait." },
} satisfies Meta<typeof TypingText>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithoutCursor: Story = { args: { cursor: false } };
