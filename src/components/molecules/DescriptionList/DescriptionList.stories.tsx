import type { Meta, StoryObj } from "@storybook/react-vite";

import { Badge, Link } from "@/components/atoms";

import { DescriptionList } from "./DescriptionList";

const meta = {
  title: "Molecules/DescriptionList",
  component: DescriptionList,
  args: {
    items: [
      { label: "Name", value: "Ines Prado" },
      { label: "Pond", value: "Old mill" },
      { label: "Status", value: <Badge tone="success">Awake</Badge> },
      { label: "Site", value: <Link href="#pond">old-mill.example</Link> },
    ],
  },
} satisfies Meta<typeof DescriptionList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Divided: Story = { args: { divided: true } };
export const Columns: Story = { args: { direction: "column", columns: 4 } };
export const LongText: Story = {
  args: {
    divided: true,
    items: [
      {
        label: "A name that somebody wrote in one breath",
        value: "supercalifragilisticexpialidocious-and-then-some@example.com",
      },
      {
        label: "Story",
        value:
          "Found at the edge of the old mill, on a night with no moon, humming.",
      },
    ],
  },
};
