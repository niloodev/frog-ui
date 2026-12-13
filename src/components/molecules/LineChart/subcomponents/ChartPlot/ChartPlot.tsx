"use client";

import type { CSSProperties, ReactNode } from "react";

import { cx } from "@/tools";

import type { ChartOwnProps, ChartSeries } from "../../LineChart.types";
import { seriesColor } from "../../LineChart.utils";
import { useChartPlot } from "./ChartPlot.hook";

const MOST_NAMES = 8;

interface ChartPlotProps {
  title: string;
  labels: ChartOwnProps["labels"];
  categories: readonly string[];
  series: readonly ChartSeries[];
  scale: { min: number; max: number; ticks: readonly number[] };
  write: (value: number) => string;
  height: string;
  /** Categories from top to bottom, and the numbers across. */
  flat?: boolean;
  children: (active: number | undefined) => ReactNode;
}

/** Axes, grid and the reading of each point, around the marks. */
export function ChartPlot({
  title,
  labels: {
    plot: plotLabel = (name: string) =>
      `${name}. The arrow keys read each point`,
  } = {},
  categories,
  series,
  scale: { min, max, ticks },
  write,
  height,
  flat = false,
  children,
}: ChartPlotProps) {
  const count = categories.length;
  const { fieldRef, active, isSpoken, plotProps } = useChartPlot(count, flat);
  const share = (value: number) => ((value - min) / (max - min)) * 100;
  const step = flat ? 1 : Math.ceil(count / MOST_NAMES);
  const middle = ((active ?? 0) + 0.5) / count;
  const tip = active !== undefined && (
    <>
      <span className="frog-chart__tip-title">{categories[active]}</span>
      {series.map((one, index) => {
        const value = one.values[active];
        const { className, style } = seriesColor(one, index, series.length);
        return (
          <span
            key={one.label}
            className={cx("frog-chart__reading", className)}
            style={style}
          >
            <b>{value === null || value === undefined ? "-" : write(value)}</b>
            {series.length > 1 && <span> {one.label}</span>}
          </span>
        );
      })}
    </>
  );

  return (
    <div
      className={cx("frog-chart__plot", flat && "frog-chart__plot--flat")}
      style={{ "--frog-chart-height": height } as CSSProperties}
    >
      <div className="frog-chart__scale" aria-hidden="true">
        {ticks.map((tick) => (
          <span key={tick}>{write(tick)}</span>
        ))}
      </div>
      <div
        ref={fieldRef}
        role="group"
        tabIndex={0}
        aria-label={plotLabel(title)}
        className="frog-chart__field"
        {...plotProps}
      >
        <div className="frog-chart__grid" aria-hidden="true">
          {ticks.map((tick) => (
            <span
              key={tick}
              data-zero={tick === 0 || undefined}
              style={{ "--frog-chart-at": `${share(tick)}%` } as CSSProperties}
            />
          ))}
        </div>
        {active !== undefined && (
          <span
            aria-hidden="true"
            className="frog-chart__slot"
            style={
              {
                "--frog-chart-from": `${(active / count) * 100}%`,
                "--frog-chart-size": `${100 / count}%`,
              } as CSSProperties
            }
          />
        )}
        <div className="frog-chart__marks" aria-hidden="true">
          {children(active)}
        </div>
        {tip && (
          <div
            aria-hidden="true"
            data-side={middle > 0.5 ? "start" : "end"}
            className="frog-chart__tip"
            style={{ "--frog-chart-at": `${middle * 100}%` } as CSSProperties}
          >
            {tip}
          </div>
        )}
        <div role="status" className="frog-sr-only">
          {isSpoken && tip}
        </div>
      </div>
      <div className="frog-chart__names" aria-hidden="true">
        {categories.map((name, index) => (
          <span
            key={`${index} ${name}`}
            data-active={index === active || undefined}
            data-minor={flat || index % (step * 2) === 0 ? undefined : true}
            hidden={index % step !== 0}
            style={
              {
                "--frog-chart-at": `${((index + 0.5) / count) * 100}%`,
              } as CSSProperties
            }
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
