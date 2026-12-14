import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  SquareIcon,
  IconButton,
  MinusIcon,
  StatusDot,
  Text,
  XIcon,
} from "@/components/atoms";

import { Titlebar } from "./Titlebar";

const FRAME = {
  overflow: "clip",
  border: "1px solid var(--frog-border-strong)",
  borderRadius: "var(--frog-radius-lg)",
  background: "var(--frog-surface-card)",
};

const meta = {
  title: "Atoms/Titlebar",
  component: Titlebar,
  args: { title: "bash: ~/library" },
  decorators: [
    (Story) => (
      <div style={FRAME}>
        <Story />
        <Text size="sm" style={{ padding: "var(--frog-space-5)" }}>
          Your panel goes here.
        </Text>
      </div>
    ),
  ],
} satisfies Meta<typeof Titlebar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithAside: Story = {
  args: {
    aside: (
      <StatusDot tone="success" live>
        Online
      </StatusDot>
    ),
  },
};
export const WithoutDots: Story = { args: { dots: false, title: "logs" } };
export const LongTitle: Story = {
  args: {
    title: "bash: ~/projects/retro/library/backups/2026/december/first-week",
    aside: <StatusDot tone="warning">Syncing</StatusDot>,
  },
};
export const EmptyTitle: Story = { args: { title: "" } };
export const FlushWindowButtons: Story = {
  args: {
    title: "Vee",
    dots: false,
    flush: true,
    aside: (
      <>
        <StatusDot tone="success">Synced</StatusDot>
        <div>
          <IconButton label="Minimize" icon={<MinusIcon />} />
          <IconButton label="Maximize" icon={<SquareIcon />} />
          <IconButton label="Close" icon={<XIcon />} />
        </div>
      </>
    ),
  },
};
