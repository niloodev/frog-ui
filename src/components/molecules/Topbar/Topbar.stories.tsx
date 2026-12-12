import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button, Link } from "@/components/atoms";

import { Topbar } from "./Topbar";

const meta = {
  title: "Molecules/Topbar",
  component: Topbar,
  args: { title: "frog@ui: ~/showcase" },
} satisfies Meta<typeof Topbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <>
        <Link href="#work" variant="quiet" lettering="pixel">
          Work
        </Link>
        <Link href="#contact" variant="quiet" lettering="pixel">
          Contact
        </Link>
        <Button size="sm">Play</Button>
      </>
    ),
  },
};
export const OwnBrand: Story = { args: { brand: "FROG" } };
