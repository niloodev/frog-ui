import type { Meta, StoryObj } from "@storybook/react-vite";

import { InfoRow } from "./InfoRow";

const meta = {
  title: "Molecules/InfoRow",
  component: InfoRow,
  args: { label: "Email", value: "frog@example.com" },
} satisfies Meta<typeof InfoRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const AsLink: Story = {
  args: {
    label: "GitHub",
    value: "github.com/niloodev",
    href: "https://github.com/niloodev",
  },
};
export const WithNote: Story = {
  args: {
    label: "Server",
    value: "pond-01",
    note: "Express and PostgreSQL, two replicas",
    tone: "info",
  },
};
export const LongText: Story = {
  args: {
    value: "a-very-long-address-that-does-not-fit@example.com",
    note: "Nothing is cut",
  },
  decorators: [
    (Story) => (
      <div className="sb-narrow">
        <Story />
      </div>
    ),
  ],
};
export const Plain: Story = { args: { variant: "plain" } };
