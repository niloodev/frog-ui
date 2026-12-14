import type { Meta, StoryObj } from "@storybook/react-vite";

import { Rating } from "./Rating";

const meta = {
  title: "Atoms/Rating",
  component: Rating,
  args: { label: "Your rating" },
} satisfies Meta<typeof Rating>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { defaultValue: 3 } };
export const Unrated: Story = {};
export const WithValue: Story = { args: { defaultValue: 4, showValue: true } };
export const ReadOnly: Story = {
  args: { label: "Average", value: 3.5, readOnly: true, showValue: true },
};
export const Hearts: Story = {
  args: { label: "Health", shape: "heart", defaultValue: 3 },
};
export const WithLabel: Story = { args: { defaultValue: 4, showLabel: true } };
export const Clearable: Story = { args: { defaultValue: 3, clearable: true } };
export const Disabled: Story = { args: { defaultValue: 2, disabled: true } };

export const Sizes: Story = {
  render: () => (
    <div className="sb-stack">
      <Rating label="Small" size="sm" defaultValue={3} />
      <Rating label="Medium" size="md" defaultValue={3} />
      <Rating label="Large" size="lg" defaultValue={3} />
    </div>
  ),
};
