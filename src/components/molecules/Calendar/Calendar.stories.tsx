import type { Meta, StoryObj } from "@storybook/react-vite";

import { Calendar } from "./Calendar";

const meta = {
  title: "Molecules/Calendar",
  component: Calendar,
  args: { label: "Release day", defaultMonth: "2026-12" },
  decorators: [
    (Story) => (
      <div className="sb-stack">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Calendar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Chosen: Story = { args: { defaultValue: "2026-12-12" } };
export const WithLimits: Story = {
  args: {
    defaultValue: "2026-12-16",
    min: "2026-12-07",
    max: "2026-12-23",
    isDayOff: (day) => new Date(`${day}T00:00:00Z`).getUTCDay() === 0,
  },
};
export const InPortuguese: Story = {
  args: {
    label: "Dia do lançamento",
    locale: "pt-BR",
    defaultValue: "2026-12-12",
    previousYearLabel: "Ano anterior",
    previousMonthLabel: "Mês anterior",
    nextMonthLabel: "Próximo mês",
    nextYearLabel: "Próximo ano",
  },
};
export const StartsOnMonday: Story = { args: { weekStartsOn: 1 } };
