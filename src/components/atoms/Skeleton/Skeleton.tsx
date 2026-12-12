import { cx } from "@/tools";

import type { SkeletonProps } from "./Skeleton.types";

/**
 * Placeholder shaped like the content to come. It is silent, so announce the
 * loading state in the container with `aria-busy`.
 */
export function Skeleton({
  shape = "text",
  width,
  height,
  className,
  style,
  ...props
}: SkeletonProps) {
  return (
    <span
      aria-hidden="true"
      className={cx("frog-skeleton", `frog-skeleton--${shape}`, className)}
      style={{ width, height, ...style }}
      {...props}
    />
  );
}
