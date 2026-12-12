import type { Meta, StoryObj } from "@storybook/react-vite";

import { Input } from "@/components/atoms/Input";

import { Field } from "./Field";

const meta = {
  title: "Atoms/Field",
  component: Field,
  args: {
    controlId: "demo",
    label: "Invite code",
    hint: "It is on the back of the box",
    children: null,
  },
  decorators: [
    (Story) => (
      <div className="sb-stack">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithControl: Story = {
  render: () => (
    <Input label="Invite code" hint="It is on the back of the box" />
  ),
};
export const WithAside: Story = {
  args: { aside: "12 / 40", children: <input id="demo" defaultValue="FROG" /> },
};
