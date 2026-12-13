import type { Meta, StoryObj } from "@storybook/react-vite";

import { LineChart } from "./LineChart";

const MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");

const meta = {
  title: "Molecules/LineChart",
  component: LineChart,
  args: {
    title: "Hours in the pond",
    categories: MONTHS,
    formatValue: (value) => `${value} h`,
    series: [
      {
        label: "Hours",
        values: [12, 19, 15, 28, 24, 31, 42, 38, 30, 33, 41, 47],
      },
    ],
  },
} satisfies Meta<typeof LineChart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { area: true } };
export const Many: Story = {
  args: {
    description: "Last year, by frog",
    series: [
      {
        label: "Ines",
        values: [12, 19, 15, 28, 24, 31, 42, 38, 30, 33, 41, 47],
      },
      {
        label: "Otto",
        values: [30, 28, 31, 22, 18, 20, 16, 14, 19, 12, 9, 11],
      },
      { label: "Bea", values: [5, 9, 12, 14, 13, 22, 25, 24, 28, 24, 26, 25] },
      { label: "Ugo", values: [2, 4, 3, 6, 9, 8, 7, 12, 14, 17, 16, 20] },
    ],
  },
};
export const Step: Story = {
  args: { curve: "step", title: "Frogs awake", formatValue: String },
};
export const WithHoles: Story = {
  args: {
    series: [
      {
        label: "Hours",
        values: [12, 19, null, null, 24, 31, 42, null, 30, 33, 41, 47],
      },
    ],
  },
};
export const BelowZero: Story = {
  args: {
    area: true,
    title: "Water",
    formatValue: (value) => `${value} °C`,
    series: [
      {
        label: "Degrees",
        values: [-8, -4, 2, 9, 14, 19, 22, 21, 15, 8, 1, -6],
      },
    ],
  },
};
export const Empty: Story = { args: { series: [] } };
