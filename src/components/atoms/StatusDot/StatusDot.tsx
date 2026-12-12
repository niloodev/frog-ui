import { cx, toneClass } from "@/tools";

import type { StatusDotProps } from "./StatusDot.types";

/** Indicator light with its text beside it. Color alone never carries the state. */
export function StatusDot({
  tone = "success",
  live = false,
  className,
  children,
  ...props
}: StatusDotProps) {
  return (
    <span
      className={cx("frog-status-dot", toneClass(tone), className)}
      {...props}
    >
      <span
        className="frog-status-dot__light"
        data-live={live || undefined}
        aria-hidden="true"
      />
      {children}
    </span>
  );
}
