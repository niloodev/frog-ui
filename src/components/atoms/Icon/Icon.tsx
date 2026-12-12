import { cx } from "@/tools";

import type { IconProps } from "./Icon.types";

/** Draws a 24 by 24 outline glyph from its children. */
export function Icon({
  size = "1.25em",
  label,
  className,
  children,
  ...props
}: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cx("frog-icon", className)}
      {...(label
        ? { role: "img", "aria-label": label }
        : { "aria-hidden": true })}
      {...props}
    >
      {children}
    </svg>
  );
}
