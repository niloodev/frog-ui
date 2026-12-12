import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";

import { Badge } from "./Badge";

const meta = {
  title: "Atoms/Badge",
  component: Badge,
  args: { children: "Completed", tone: "info" },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

const TONES = [
  "accent",
  "neutral",
  "success",
  "warning",
  "danger",
  "info",
  "highlight",
] as const;

export const Default: Story = {};

export const Tones: Story = {
  render: () => (
    <div className="sb-row">
      {TONES.map((tone) => (
        <Badge key={tone} tone={tone}>
          {tone}
        </Badge>
      ))}
    </div>
  ),
};

export const Solid: Story = {
  render: () => (
    <div className="sb-row">
      {TONES.map((tone) => (
        <Badge key={tone} tone={tone} variant="solid">
          {tone}
        </Badge>
      ))}
    </div>
  ),
};

export const Outline: Story = {
  render: () => (
    <div className="sb-row">
      {TONES.map((tone) => (
        <Badge key={tone} tone={tone} variant="outline">
          {tone}
        </Badge>
      ))}
    </div>
  ),
};

export const OwnColor: Story = {
  args: {
    children: "Any color",
    style: { "--frog-tone": "#ff8a4c" } as CSSProperties,
  },
};
