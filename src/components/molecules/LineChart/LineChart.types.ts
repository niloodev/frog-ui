import type { HTMLAttributes, ReactNode, Ref } from "react";

import type { Tone } from "@/tools";

export interface ChartSeries {
  label: string;
  /** One for each category. `null` leaves a hole. */
  values: readonly (number | null)[];
  /** Without it, each series gets the next color of a fixed order. */
  tone?: Tone;
}

export interface ChartLabels {
  showTable?: string;
  showChart?: string;
  /** Says how to read the points, for who uses the keyboard. */
  plot?: (title: string) => string;
  /** Title of the first column of the table. */
  category?: string;
  empty?: ReactNode;
}

export interface ChartOwnProps extends Omit<
  HTMLAttributes<HTMLElement>,
  "title" | "children"
> {
  /** What it shows. */
  title: string;
  /** Hides the title when there is already one nearby. It is still read aloud. */
  hideTitle?: boolean;
  description?: ReactNode;
  /** Writes the numbers, with units. */
  formatValue?: (value: number) => string;
  labels?: ChartLabels;
  ref?: Ref<HTMLElement>;
}

export interface LineChartProps extends ChartOwnProps {
  /** Moments, from left to right. */
  categories: readonly string[];
  series: readonly ChartSeries[];
  /** Washes the space under each line. Best with one. */
  area?: boolean;
  /** `step` holds each value until the next one. */
  curve?: "straight" | "step";
  /** Lowest number of the scale. Zero without it. */
  min?: number;
  /** CSS height of the drawing. */
  height?: string;
}
