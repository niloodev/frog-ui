import { cx } from "@/tools";

import type { ScanlinesProps } from "./Scanlines.types";

/** Old screen texture over its parent. Never catches the pointer. */
export function Scanlines({
  fixed = false,
  vignette = false,
  className,
  ...props
}: ScanlinesProps) {
  return (
    <div
      aria-hidden="true"
      className={cx(
        "frog-scanlines",
        fixed && "frog-scanlines--fixed",
        vignette && "frog-scanlines--vignette",
        className,
      )}
      {...props}
    />
  );
}
