"use client";

import { cx } from "@/tools";

import { useCountUp } from "./CountUp.hook";
import type { CountUpProps } from "./CountUp.types";

/** Number that counts when it reaches the screen. Screen readers get the final one. */
export function CountUp({
  to,
  from,
  duration,
  format = String,
  className,
  ref,
  ...props
}: CountUpProps) {
  const { elementRef, value } = useCountUp({ to, from, duration, ref });

  return (
    <span
      ref={elementRef}
      className={cx("frog-count-up", className)}
      {...props}
    >
      <span aria-hidden="true">{format(value)}</span>
      <span className="frog-sr-only">{format(to)}</span>
    </span>
  );
}
