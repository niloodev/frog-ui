import type { Meta, StoryObj } from "@storybook/react-vite";

import { Avatar } from "./Avatar";

const meta = {
  title: "Atoms/Avatar",
  component: Avatar,
  args: { name: "Ada Lovelace" },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

const PORTRAIT =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 4'%3E%3Cpath fill='%232f9b5e' d='M0 0h4v4H0z'/%3E%3Cpath fill='%234ee98a' d='M1 1h2v1H1zM0 3h4v1H0z'/%3E%3C/svg%3E";

export const Initials: Story = {};
export const WithImage: Story = { args: { src: PORTRAIT } };

export const WithStatus: Story = { args: { status: "online", size: "lg" } };

export const OwnInitials: Story = {
  args: { name: "OKN", initials: "OKN", lettering: "pixel", size: "lg" },
};

export const Sizes: Story = {
  render: () => (
    <div className="sb-row">
      <Avatar name="Ada Lovelace" size="sm" />
      <Avatar name="Ada Lovelace" size="md" />
      <Avatar name="Ada Lovelace" size="lg" />
      <Avatar name="Ada Lovelace" size="xl" />
    </div>
  ),
};
