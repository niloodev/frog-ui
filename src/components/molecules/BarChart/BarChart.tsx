"use client";

import type { CSSProperties } from "react";

import {
  ChartFrame,
  ChartPlot,
  roundScale,
  seriesColor,
  writeNumber,
} from "@/components/molecules/LineChart";
import { cx } from "@/tools";

import type { BarChartProps } from "./BarChart.types";

const ROW = 2.25;

/** Compares amounts, side by side. */
export function BarChart({
  categories,
  series,
  direction = "column",
  stacked = false,
  showValues = false,
  height,
  formatValue = writeNumber,
  className,
  ...props
}: BarChartProps) {
  const isFlat = direction === "row";
  const read = (row: number, one: number) => series[one]?.values[row] ?? 0;
  const places = categories.map((_, row) =>
    series.map((_, one) => {
      const start = stacked
        ? series.slice(0, one).reduce((sum, _, at) => sum + read(row, at), 0)
        : 0;
      return { start, end: start + read(row, one) };
    }),
  );
  const scale = roundScale(
    places.flat().flatMap(({ start, end }) => [start, end]),
  );
  const share = (value: number) =>
    ((value - scale.min) / (scale.max - scale.min)) * 100;
  const withValues = showValues && series.length === 1;
  const thickness = stacked ? 1 : series.length;

  return (
    <ChartFrame
      categories={categories}
      series={series}
      write={formatValue}
      className={cx("frog-chart--bar", className)}
      {...props}
    >
      <ChartPlot
        flat={isFlat}
        title={props.title}
        labels={props.labels}
        categories={categories}
        series={series}
        scale={scale}
        write={formatValue}
        height={
          height ??
          (isFlat
            ? `${categories.length * Math.max(ROW, thickness + 1)}rem`
            : "14rem")
        }
      >
        {(active) =>
          places.map((bars, row) => (
            <div
              key={`${row} ${categories[row]}`}
              data-active={row === active || undefined}
              data-lone={series.length === 1 || undefined}
              className={cx(
                "frog-chart__bars",
                stacked && "frog-chart__bars--stacked",
              )}
            >
              {bars.map(({ start, end }, one) => {
                const color = seriesColor(series[one]!, one, series.length);
                const [low, high] = [
                  share(Math.min(start, end)),
                  share(Math.max(start, end)),
                ];
                return (
                  <span
                    key={series[one]!.label}
                    className={cx("frog-chart__track", color.className)}
                    style={
                      {
                        ...color.style,
                        "--frog-chart-from": `${low}%`,
                        "--frog-chart-size": `${high - low}%`,
                      } as CSSProperties
                    }
                  >
                    {end !== start && (
                      <span
                        data-below={end < start || undefined}
                        className="frog-chart__bar"
                      />
                    )}
                    {withValues && (
                      <span className="frog-chart__value">
                        {typeof series[one]!.values[row] === "number"
                          ? formatValue(read(row, one))
                          : "-"}
                      </span>
                    )}
                  </span>
                );
              })}
            </div>
          ))
        }
      </ChartPlot>
    </ChartFrame>
  );
}
