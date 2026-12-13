import type { Meta, StoryObj } from "@storybook/react-vite";

import { BarChart } from "./BarChart";

const meta = {
  title: "Molecules/BarChart",
  component: BarChart,
  args: {
    title: "Flies by day",
    categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    series: [{ label: "Flies", values: [24, 38, 31, 45, 52, 70, 63] }],
  },
} satisfies Meta<typeof BarChart>;

export default meta;
type Story = StoryObj<typeof meta>;

const two = [
  { label: "Day", values: [24, 38, 31, 45, 52, 70, 63] },
  { label: "Night", values: [40, 22, 48, 30, 61, 44, 38] },
  { label: "Dawn", values: [8, 12, 6, 14, 10, 18, 9] },
];

export const Default: Story = {};
export const WithValues: Story = { args: { showValues: true } };
export const Grouped: Story = { args: { series: two } };
export const Stacked: Story = { args: { series: two, stacked: true } };
export const Rows: Story = {
  args: {
    title: "Time by pond",
    direction: "row",
    showValues: true,
    formatValue: (value) => `${value} h`,
    categories: ["Old mill", "North reeds", "The station at low tide", "Lake"],
    series: [{ label: "Hours", values: [41, 28, 12, 6] }],
  },
};
export const BelowZero: Story = {
  args: {
    title: "Grams, from last week",
    series: [{ label: "Grams", values: [4, -3, 6, 8, -5, 2, 9] }],
  },
};
export const Empty: Story = { args: { categories: [], series: [] } };
