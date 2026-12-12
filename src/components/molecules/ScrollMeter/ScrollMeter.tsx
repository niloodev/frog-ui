"use client";

import type { CSSProperties } from "react";

import { cx } from "@/tools";

import { useScrollMeter } from "./ScrollMeter.hook";
import type { ScrollMeterProps } from "./ScrollMeter.types";

/** How far down the page you are, on the edge of a wide window. Decorative. */
export function ScrollMeter({
  target,
  label = "Progress",
  unit = "%",
  segments = 22,
  appearAfter = target ? 0 : 0.6,
  className,
  style,
  ...props
}: ScrollMeterProps) {
  const { percent, visible } = useScrollMeter(appearAfter, target);
  const lit = Math.round((percent / 100) * segments);

  return (
    <div
      aria-hidden="true"
      data-visible={visible || undefined}
      className={cx(
        "frog-scroll-meter",
        target && "frog-scroll-meter--inside",
        className,
      )}
      style={
        {
          "--frog-segments": segments,
          "--frog-lit": lit,
          ...style,
        } as CSSProperties
      }
      {...props}
    >
      <span className="frog-scroll-meter__label">{label}</span>
      <div className="frog-scroll-meter__track">
        <div className="frog-scroll-meter__cells">
          <div className="frog-scroll-meter__light">
            <div className="frog-scroll-meter__fill" />
          </div>
        </div>
      </div>
      <span className="frog-scroll-meter__value">
        {percent}
        <span className="frog-scroll-meter__unit">{unit}</span>
      </span>
    </div>
  );
}
