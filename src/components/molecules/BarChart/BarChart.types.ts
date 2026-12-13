import type {
  ChartOwnProps,
  ChartSeries,
} from "@/components/molecules/LineChart";

export interface BarChartProps extends ChartOwnProps {
  categories: readonly string[];
  series: readonly ChartSeries[];
  /** `row` lays the bars down, for long names. */
  direction?: "column" | "row";
  /** Puts the series on top of each other, when they add up to something. Not for numbers below zero. */
  stacked?: boolean;
  /** Writes each number at the end of its bar. Only for one series. */
  showValues?: boolean;
  /** CSS height of the drawing. Rows take what they need without it. */
  height?: string;
}
