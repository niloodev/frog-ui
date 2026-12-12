import type { Meta, StoryObj } from "@storybook/react-vite";

import { DatePicker } from "./DatePicker";

const meta = {
  title: "Molecules/DatePicker",
  component: DatePicker,
  args: { label: "Release day" },
  decorators: [
    (Story) => (
      <div className="sb-stack">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Chosen: Story = {
  args: { defaultValue: "2026-12-12", hint: "Frogs ship on Saturdays" },
};
export const WithLimits: Story = {
  args: { min: "2026-12-07", max: "2026-12-23", defaultValue: "2026-12-10" },
};
export const WithError: Story = { args: { error: "Pick a day" } };
export const Disabled: Story = {
  args: { disabled: true, defaultValue: "2026-12-12" },
};
export const Inline: Story = { args: { inline: true } };
