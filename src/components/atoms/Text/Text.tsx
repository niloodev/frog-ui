import { createElement } from "react";

import { cx } from "@/tools";

import type { TextProps } from "./Text.types";

/** Running text in the mono face. */
export function Text({
  as = "p",
  size = "md",
  color = "body",
  truncate = false,
  className,
  ...props
}: TextProps) {
  return createElement(as, {
    className: cx(
      "frog-text",
      `frog-text--${size}`,
      `frog-text--${color}`,
      truncate && "frog-text--truncate",
      className,
    ),
    ...props,
  });
}
