import { cx } from "@/tools";

import type { IconButtonProps } from "./IconButton.types";

/** Square button with only an icon, for toolbars and compact actions. */
export function IconButton({
  label,
  icon,
  variant = "ghost",
  size = "md",
  pressed,
  className,
  ...props
}: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      className={cx(
        "frog-icon-button",
        `frog-icon-button--${variant}`,
        `frog-icon-button--${size}`,
        className,
      )}
      {...props}
    >
      {icon}
    </button>
  );
}
