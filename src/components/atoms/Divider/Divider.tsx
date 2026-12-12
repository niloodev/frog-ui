import { cx } from "@/tools";

import type { DividerProps } from "./Divider.types";

/** Separates groups. Children become a label on the line. */
export function Divider({
  orientation = "horizontal",
  variant = "solid",
  align = "start",
  className,
  ...props
}: DividerProps) {
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={cx(
        "frog-divider",
        `frog-divider--${orientation}`,
        `frog-divider--${variant}`,
        align === "center" && "frog-divider--center",
        className,
      )}
      {...props}
    />
  );
}
