import type { Meta, StoryObj } from "@storybook/react-vite";

import { AvatarUpload } from "./AvatarUpload";

const meta = {
  title: "Molecules/AvatarUpload",
  component: AvatarUpload,
  args: { label: "Profile picture", person: "Ines Prado" },
  decorators: [
    (Story) => (
      <div className="sb-stack">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AvatarUpload>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithPicture: Story = {
  args: {
    src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 2 2'%3E%3Cpath fill='%234ee98a' d='M0 0h1v1H0zM1 1h1v1H1z'/%3E%3Cpath fill='%23123' d='M1 0h1v1H1zM0 1h1v1H0z'/%3E%3C/svg%3E",
    hint: "PNG or JPG, up to 2 MB",
  },
};
export const WithError: Story = { args: { error: "Choose an image file" } };
export const Disabled: Story = { args: { disabled: true } };
