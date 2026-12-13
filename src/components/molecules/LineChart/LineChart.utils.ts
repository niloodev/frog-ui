import type { CSSProperties } from "react";

import { toneClass } from "@/tools";

import type { ChartSeries } from "./LineChart.types";

const COLORS = 5;

/** Color of a series. Alone, it takes the accent. */
export function seriesColor({ tone }: ChartSeries, index: number, of: number) {
  if (tone || of === 1) return { className: toneClass(tone ?? "accent") };
  return {
    className: "frog-tone-series",
    style: {
      "--frog-tone": `var(--frog-series-${(index % COLORS) + 1})`,
    } as CSSProperties,
  };
}

export const writeNumber = (value: number) =>
  value.toLocaleString("en", { maximumFractionDigits: 2 });

/** Round numbers that hold every value, with zero among them unless told otherwise. */
export function roundScale(values: readonly number[], least = 0, steps = 4) {
  const real = values.filter(Number.isFinite);
  const low = real.reduce((most, value) => Math.min(most, value), least);
  const high = real.reduce((most, value) => Math.max(most, value), low);
  const rough = (high - low || Math.abs(high) || steps) / steps;
  const power = 10 ** Math.floor(Math.log10(rough));
  const step =
    [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]
      .map((unit) => unit * power)
      .find((unit) => unit >= rough) ?? rough;
  const from = Math.floor(low / step);
  const to = Math.max(from + 1, Math.ceil(high / step));
  const ticks = Array.from({ length: to - from + 1 }, (_, index) =>
    Number(((from + index) * step).toPrecision(12)),
  );
  return { min: ticks[0]!, max: ticks.at(-1)!, ticks };
}

interface Point {
  x: number;
  y: number;
}

/** Places each value from 0 to 100, in runs that stop at the holes. */
export function runsOf(
  values: readonly (number | null)[],
  { min, max }: { min: number; max: number },
) {
  const runs: Point[][] = [[]];
  values.forEach((value, index) => {
    if (value === null) runs.push([]);
    else {
      runs.at(-1)!.push({
        x: ((index + 0.5) / values.length) * 100,
        y: 100 - ((value - min) / (max - min)) * 100,
      });
    }
  });
  return runs.filter((run) => run.length > 0);
}

export function drawRun(run: readonly Point[], curve: "straight" | "step") {
  return run
    .map(({ x, y }, index) => {
      if (index === 0) return `M${x} ${y}`;
      return curve === "step" ? `H${x}V${y}` : `L${x} ${y}`;
    })
    .join("");
}
