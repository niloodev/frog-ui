import type { Meta, StoryObj } from "@storybook/react-vite";

import { Scanlines } from "./Scanlines";

const meta = {
  title: "Atoms/Scanlines",
  component: Scanlines,
} satisfies Meta<typeof Scanlines>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OverContent: Story = {
  render: (args) => (
    <div
      className="sb-stack"
      style={{
        position: "relative",
        padding: 48,
        background: "var(--frog-accent-deep)",
      }}
    >
      <h3 className="frog-heading frog-heading--lg">INSERT COIN</h3>
      <Scanlines {...args} />
    </div>
  ),
};
export const Vignette: Story = { ...OverContent, args: { vignette: true } };
