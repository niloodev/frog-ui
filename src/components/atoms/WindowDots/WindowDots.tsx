import { cx } from "@/tools";

import type { WindowDotsProps } from "./WindowDots.types";

/** Three lights of a window bar. Decorative: they do not close anything. */
export function WindowDots({
  size = "md",
  className,
  ...props
}: WindowDotsProps) {
  return (
    <span
      aria-hidden="true"
      className={cx("frog-window-dots", `frog-window-dots--${size}`, className)}
      {...props}
    />
  );
}
