import type { CSSProperties } from "react";

import { cx, toneClass } from "@/tools";

import type { SparklineProps } from "./Sparkline.types";

/** The way a number went, as small as a word. */
export function Sparkline({
  values,
  label,
  tone = "accent",
  area = false,
  min = values.reduce((least, value) => Math.min(least, value), Infinity),
  max = values.reduce((most, value) => Math.max(most, value), -Infinity),
  className,
  style,
  ...props
}: SparklineProps) {
  const last = values.length - 1;
  const place = (value: number, index: number) => ({
    x: last > 0 ? (index / last) * 100 : 100,
    y: max > min ? 100 - ((value - min) / (max - min)) * 100 : 50,
  });
  const line = values
    .map(place)
    .map(({ x, y }, index) => `${index ? "L" : "M"}${x} ${y}`)
    .join("");
  const end = last >= 0 ? place(values[last]!, last).y : 50;

  return (
    <span
      role="img"
      aria-label={label}
      className={cx("frog-sparkline", toneClass(tone), className)}
      style={{ "--frog-sparkline-end": `${end}%`, ...style } as CSSProperties}
      {...props}
    >
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {area && last > 0 && (
          <path d={`${line}L100 100L0 100Z`} className="frog-sparkline__area" />
        )}
        {last > 0 && (
          <path
            d={line}
            vectorEffect="non-scaling-stroke"
            className="frog-sparkline__line"
          />
        )}
      </svg>
      {last >= 0 && <span className="frog-sparkline__end" />}
    </span>
  );
}
