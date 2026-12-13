import type { Meta, StoryObj } from "@storybook/react-vite";

import { Badge } from "@/components/atoms/Badge";

import { Grid } from "./Grid";

const meta = {
  title: "Atoms/Grid",
  component: Grid,
  args: {
    min: "9rem",
    columns: 4,
    children: ["Moss", "Reed", "Kelp", "Lily", "Fern", "Duckweed"].map(
      (name) => <Badge key={name}>{name}</Badge>,
    ),
  },
} satisfies Meta<typeof Grid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const TwoAtMost: Story = { args: { columns: 2, gap: 2 } };
