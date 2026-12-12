import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";

import { FrogMark } from "./FrogMark";

const meta = {
  title: "Atoms/FrogMark",
  component: FrogMark,
  args: { size: 128 },
} satisfies Meta<typeof FrogMark>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Animated: Story = { args: { animated: true } };

export const Looking: Story = {
  args: {
    style: {
      "--frog-mark-look-x": 1,
      "--frog-mark-look-y": 0,
    } as CSSProperties,
  },
};

export const EveryPhosphor: Story = {
  render: () => (
    <div className="sb-row">
      {["green", "azure", "amber", "cyan", "magenta"].map((accent) => (
        <span key={accent} data-accent={accent}>
          <FrogMark size={64} />
        </span>
      ))}
    </div>
  ),
};
export const Asleep: Story = { args: { asleep: true } };
