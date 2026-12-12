import type { Meta, StoryObj } from "@storybook/react-vite";

import { Text } from "./Text";

const meta = {
  title: "Atoms/Text",
  component: Text,
  args: {
    children: "Track everything you watch and play, on your own machine.",
  },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
  render: () => (
    <div className="sb-stack">
      <Text size="lg">Large text for introductions.</Text>
      <Text size="md">Medium text for most of the interface.</Text>
      <Text size="sm">Small text for details.</Text>
      <Text size="xs">Extra small text for captions.</Text>
    </div>
  ),
};

export const Colors: Story = {
  render: () => (
    <div className="sb-stack">
      <Text color="strong">Strong</Text>
      <Text color="body">Body</Text>
      <Text color="dim">Dim</Text>
      <Text color="accent">Accent</Text>
      <Text color="danger">Danger</Text>
    </div>
  ),
};

export const Truncated: Story = {
  args: { truncate: true },
  decorators: [
    (Story) => (
      <div className="sb-narrow">
        <Story />
      </div>
    ),
  ],
};
