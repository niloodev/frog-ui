import type { Meta, StoryObj } from "@storybook/react-vite";

import { Text } from "@/components/atoms/Text";

import { Container } from "./Container";

const meta = {
  title: "Atoms/Container",
  component: Container,
  args: { children: <Text>The pond keeps its shape on any screen.</Text> },
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Container>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const ForReading: Story = { args: { size: "sm", as: "article" } };
