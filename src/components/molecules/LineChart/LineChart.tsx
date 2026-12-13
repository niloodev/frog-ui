"use client";

import type { CSSProperties } from "react";

import { cx } from "@/tools";

import type { LineChartProps } from "./LineChart.types";
import {
  drawRun,
  roundScale,
  runsOf,
  seriesColor,
  writeNumber,
} from "./LineChart.utils";
import { ChartFrame, ChartPlot } from "./subcomponents";

/**
 * How numbers change along the time.
 *
 * @example
 * ```tsx
 * <LineChart
 *   title="Hours in the pond"
 *   categories={["Jan", "Feb", "Mar"]}
 *   formatValue={(hours) => `${hours} h`}
 *   series={[{ label: "Ines", values: [12, 19, null] }]}
 * />
 * ```
 */
export function LineChart({
  categories,
  series,
  area = false,
  curve = "straight",
  min,
  height = "14rem",
  formatValue = writeNumber,
  className,
  ...props
}: LineChartProps) {
  const values = series
    .flatMap((one) => one.values)
    .filter((value) => value !== null);
  const scale = roundScale(values, min);
  const floor = 100 - ((0 - scale.min) / (scale.max - scale.min)) * 100;
  const base = Math.min(100, Math.max(0, floor));

  return (
    <ChartFrame
      categories={categories}
      series={series}
      write={formatValue}
      className={cx("frog-chart--line", className)}
      {...props}
    >
      <ChartPlot
        title={props.title}
        labels={props.labels}
        categories={categories}
        series={series}
        scale={scale}
        write={formatValue}
        height={height}
      >
        {(active) =>
          series.map((one, index) => {
            const color = seriesColor(one, index, series.length);
            const runs = runsOf(one.values, scale);
            const last = one.values.findLastIndex((value) => value !== null);
            const marks = [last, active].filter(
              (mark, at, all) =>
                mark !== undefined &&
                all.indexOf(mark) === at &&
                typeof one.values[mark] === "number",
            ) as number[];
            return (
              <div
                key={one.label}
                className={cx("frog-chart__series", color.className)}
                style={color.style}
              >
                <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                  {runs.map((run) => (
                    <g key={run[0]!.x}>
                      {area && (
                        <path
                          d={`${drawRun(run, curve)}V${base}H${run[0]!.x}Z`}
                          className="frog-chart__area"
                        />
                      )}
                      <path
                        d={drawRun(run, curve)}
                        vectorEffect="non-scaling-stroke"
                        className="frog-chart__line"
                      />
                    </g>
                  ))}
                </svg>
                {marks.map((mark) => {
                  const [point] = runsOf([one.values[mark]!], scale)[0]!;
                  return (
                    <span
                      key={mark}
                      data-active={mark === active || undefined}
                      className="frog-chart__dot"
                      style={
                        {
                          left: `${((mark + 0.5) / categories.length) * 100}%`,
                          top: `${point!.y}%`,
                        } as CSSProperties
                      }
                    />
                  );
                })}
              </div>
            );
          })
        }
      </ChartPlot>
    </ChartFrame>
  );
}
