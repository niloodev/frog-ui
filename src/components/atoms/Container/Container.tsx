import type { ElementType } from "react";

import { cx } from "@/tools";

import type { ContainerProps } from "./Container.types";

/** Centers the content and keeps it away from the edges of the screen. */
export function Container({
  as = "div",
  size = "lg",
  className,
  ...props
}: ContainerProps) {
  const Root = as as ElementType;

  return (
    <Root
      className={cx("frog-container", `frog-container--${size}`, className)}
      {...props}
    />
  );
}
