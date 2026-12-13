"use client";

import { useState } from "react";
import type { CSSProperties } from "react";

import {
  ChartFrame,
  seriesColor,
  writeNumber,
} from "@/components/molecules/LineChart";
import { cx } from "@/tools";

import type { DonutChartProps } from "./DonutChart.types";
import { fewParts } from "./DonutChart.utils";

const GAP = 0.8;

/** Parts of one whole. With close amounts, a `BarChart` reads better. */
export function DonutChart({
  parts: given,
  totalLabel = "total",
  restLabel = "Others",
  valueLabel = "Amount",
  formatValue = writeNumber,
  className,
  ...props
}: DonutChartProps) {
  const [active, setActive] = useState<string>();
  const {
    plot: plotLabel = (name: string) =>
      `${name}. The arrow keys read each part`,
  } = props.labels ?? {};
  const parts = fewParts(given, restLabel);
  const total = parts.reduce((sum, { value }) => sum + value, 0);
  const shares = parts.map(({ value }) => (value / total) * 100);
  const percent = (share: number) =>
    share > 0 && share < 1 ? "<1%" : `${Math.round(share)}%`;
  const shown = parts.find(({ label }) => label === active);

  return (
    <ChartFrame
      categories={given.map(({ label }) => label)}
      series={[
        {
          label: valueLabel,
          values: total ? given.map(({ value }) => value) : [],
        },
      ]}
      write={formatValue}
      className={cx("frog-chart--donut", className)}
      {...props}
    >
      <div
        role="group"
        tabIndex={0}
        aria-label={plotLabel(props.title)}
        className="frog-chart__whole"
        onKeyDown={(event) => {
          const at = parts.findIndex(({ label }) => label === active);
          const last = parts.length - 1;
          const moves: Record<string, number> = {
            ArrowRight: at < 0 ? 0 : (at + 1) % parts.length,
            ArrowDown: at < 0 ? 0 : (at + 1) % parts.length,
            ArrowLeft: at < 0 ? last : (at + last) % parts.length,
            ArrowUp: at < 0 ? last : (at + last) % parts.length,
            Home: 0,
            End: last,
          };
          if (event.key === "Escape" && active !== undefined) {
            event.preventDefault();
            setActive(undefined);
            return;
          }
          const next = moves[event.key];
          if (next === undefined) return;
          event.preventDefault();
          setActive(parts[next]?.label);
        }}
        onBlur={() => setActive(undefined)}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") setActive(undefined);
        }}
      >
        <div className="frog-chart__ring" aria-hidden="true">
          <svg viewBox="0 0 100 100">
            {parts.map((part, index) => {
              const color = seriesColor(
                { ...part, values: [] },
                index,
                parts.length,
              );
              const before = shares
                .slice(0, index)
                .reduce((sum, share) => sum + share, 0);
              const gap =
                parts.length > 1 ? Math.min(GAP, shares[index]! / 2) : 0;
              return (
                <circle
                  key={part.label}
                  cx="50"
                  cy="50"
                  r="41"
                  pathLength={100}
                  data-dim={(shown && shown !== part) || undefined}
                  className={cx("frog-chart__part", color.className)}
                  style={
                    {
                      ...color.style,
                      strokeDasharray: `${shares[index]! - gap} 100`,
                      strokeDashoffset: -before - gap / 2,
                    } as CSSProperties
                  }
                  onPointerEnter={() => setActive(part.label)}
                />
              );
            })}
          </svg>
          <div className="frog-chart__total">
            <b>{formatValue(shown?.value ?? total)}</b>
            <span>{shown?.label ?? totalLabel}</span>
          </div>
        </div>
        <ul className="frog-chart__parts" aria-hidden="true">
          {parts.map((part, index) => {
            const color = seriesColor(
              { ...part, values: [] },
              index,
              parts.length,
            );
            return (
              <li
                key={part.label}
                data-active={part === shown || undefined}
                className={cx("frog-chart__key", color.className)}
                style={color.style}
                onPointerEnter={() => setActive(part.label)}
              >
                <span className="frog-chart__name">{part.label}</span>
                <b>{percent(shares[index]!)}</b>
              </li>
            );
          })}
        </ul>
        <div role="status" className="frog-sr-only">
          {shown &&
            `${shown.label}, ${formatValue(shown.value)}, ${percent(shares[parts.indexOf(shown)]!)}`}
        </div>
      </div>
    </ChartFrame>
  );
}
