import { createElement } from "react";
import type { CSSProperties } from "react";

import { cx } from "@/tools";

import type { StackProps } from "./Stack.types";

/** Puts things one after another, with even space between them. */
export function Stack({
  as = "div",
  direction = "column",
  gap = 4,
  align,
  justify,
  className,
  style,
  ...props
}: StackProps) {
  return createElement(as, {
    ...props,
    className: cx(
      "frog-stack",
      `frog-stack--${direction}`,
      align && `frog-stack--align-${align}`,
      justify && `frog-stack--justify-${justify}`,
      className,
    ),
    style: {
      "--frog-stack-gap": gap === 0 ? 0 : `var(--frog-space-${gap})`,
      ...style,
    } as CSSProperties,
  });
}
