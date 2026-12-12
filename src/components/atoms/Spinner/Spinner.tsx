import { cx } from "@/tools";

import { RING, STEP } from "./Spinner.constants";
import type { SpinnerProps } from "./Spinner.types";

/** Short wait with no known length. For content that is loading, use Skeleton. */
export function Spinner({
  label = "Loading",
  variant = "blocks",
  size = "md",
  className,
  ...props
}: SpinnerProps) {
  return (
    <span
      role={label ? "status" : undefined}
      aria-hidden={label ? undefined : true}
      className={cx(
        "frog-spinner",
        `frog-spinner--${variant}`,
        `frog-spinner--${size}`,
        className,
      )}
      {...props}
    >
      {variant === "blocks" ? (
        <svg viewBox="0 0 11 11" aria-hidden="true">
          {RING.map(([x, y], index) => (
            <rect
              key={index}
              x={x * 4}
              y={y * 4}
              width="3"
              height="3"
              style={{ animationDelay: `${(index - RING.length) * STEP}s` }}
            />
          ))}
        </svg>
      ) : (
        <span className="frog-spinner__glyph" aria-hidden="true" />
      )}
      {label && <span className="frog-sr-only">{label}</span>}
    </span>
  );
}
