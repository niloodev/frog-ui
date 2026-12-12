import type { Meta, StoryObj } from "@storybook/react-vite";

import { Code } from "./Code";

const meta = {
  title: "Atoms/Code",
  component: Code,
  args: { children: "npm run check" },
} satisfies Meta<typeof Code>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const InSentence: Story = {
  render: () => (
    <p>
      Set <Code>data-accent=&quot;azure&quot;</Code> on any element to change
      its phosphor.
    </p>
  ),
};
