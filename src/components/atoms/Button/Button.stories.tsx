import type { Meta, StoryObj } from "@storybook/react-vite";

import { PlayIcon } from "@/components/atoms/Icon";

import { Button } from "./Button";

const meta = {
  title: "Atoms/Button",
  component: Button,
  args: { children: "Save changes" },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
export const Secondary: Story = { args: { variant: "secondary" } };
export const Outline: Story = { args: { variant: "outline" } };
export const PixelLettering: Story = {
  args: { lettering: "pixel", size: "lg", children: "Press start" },
};
export const Ghost: Story = { args: { variant: "ghost" } };
export const Danger: Story = {
  args: { variant: "danger", children: "Delete save" },
};
export const WithIcon: Story = {
  args: { icon: <PlayIcon />, children: "Launch game" },
};
export const Loading: Story = { args: { loading: true, children: "Saving" } };
export const Disabled: Story = { args: { disabled: true } };
export const AsLink: Story = {
  args: { href: "#docs", children: "Read the docs" },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
};
