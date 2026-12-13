import type { ChartOwnProps } from "@/components/molecules/LineChart";
import type { Tone } from "@/tools";

export interface DonutPart {
  label: string;
  value: number;
  tone?: Tone;
}

export interface DonutChartProps extends ChartOwnProps {
  /** Parts of one whole. Past five, the smallest ones become one. */
  parts: readonly DonutPart[];
  /** Under the number in the middle. */
  totalLabel?: string;
  /** Name of what was put together. */
  restLabel?: string;
  /** Title of the column with the numbers, in the table. */
  valueLabel?: string;
}
