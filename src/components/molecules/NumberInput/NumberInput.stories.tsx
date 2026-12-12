import type { Meta, StoryObj } from "@storybook/react-vite";

import { NumberInput } from "./NumberInput";

const meta = {
  title: "Molecules/NumberInput",
  component: NumberInput,
  args: { label: "Lives", defaultValue: 3, min: 0, max: 9 },
  decorators: [
    (Story) => (
      <div className="sb-stack">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof NumberInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithUnit: Story = {
  args: {
    label: "Cache",
    unit: "GB",
    defaultValue: 1.5,
    step: 0.5,
    max: 64,
    hint: "Half a gigabyte at a time",
  },
};
export const Empty: Story = { args: { defaultValue: null, label: "Year" } };
export const AtTheTop: Story = { args: { defaultValue: 9 } };
export const WithError: Story = {
  args: { defaultValue: 12, error: "Nine is the most" },
};
export const Disabled: Story = { args: { disabled: true } };
