import { cx } from "@/tools";

import type { ButtonGroupProps } from "./ButtonGroup.types";

/** Groups related buttons under one name. */
export function ButtonGroup({
  label,
  attached = false,
  className,
  ...props
}: ButtonGroupProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cx(
        "frog-button-group",
        attached && "frog-button-group--attached",
        className,
      )}
      {...props}
    />
  );
}
