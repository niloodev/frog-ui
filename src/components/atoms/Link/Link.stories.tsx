import type { Meta, StoryObj } from "@storybook/react-vite";

import { Link } from "./Link";

const meta = {
  title: "Atoms/Link",
  component: Link,
  args: { href: "#library", children: "Open the library" },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Quiet: Story = { args: { variant: "quiet" } };
export const External: Story = {
  args: {
    href: "https://github.com/niloodev",
    external: true,
    children: "GitHub",
  },
};
export const LongAddress: Story = {
  args: {
    href: "https://example.com",
    external: true,
    children:
      "https://example.com/a/very/long/address/without/a/single/space/in/it",
  },
};
