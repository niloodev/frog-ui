import { cx } from "@/tools";

import type { VisuallyHiddenProps } from "./VisuallyHidden.types";

/** Text that only screen readers get. */
export function VisuallyHidden({ className, ...props }: VisuallyHiddenProps) {
  return <span className={cx("frog-sr-only", className)} {...props} />;
}
