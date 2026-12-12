import { cx, toneClass } from "@/tools";

import type { BadgeProps } from "./Badge.types";

/** Short state of an item, such as "Completed". */
export function Badge({
  tone = "neutral",
  variant = "soft",
  dot = true,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cx(
        "frog-badge",
        toneClass(tone),
        `frog-badge--${variant}`,
        className,
      )}
      {...props}
    >
      {dot && variant !== "solid" && (
        <span className="frog-badge__dot" aria-hidden="true" />
      )}
      {children}
    </span>
  );
}
