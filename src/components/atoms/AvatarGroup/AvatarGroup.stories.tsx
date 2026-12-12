import type { Meta, StoryObj } from "@storybook/react-vite";

import { AvatarGroup } from "./AvatarGroup";

const meta = {
  title: "Atoms/AvatarGroup",
  component: AvatarGroup,
  args: {
    label: "Players online",
    people: [
      { name: "Ada Lovelace" },
      { name: "Grace Hopper" },
      { name: "Alan Turing" },
      { name: "Hedy Lamarr" },
      { name: "Radia Perlman" },
      { name: "Frog" },
    ],
  },
} satisfies Meta<typeof AvatarGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Overflow: Story = {};
export const Everyone: Story = { args: { max: 10 } };
