import type { CSSProperties, ElementType } from "react";

import { cx } from "@/tools";

import type { GridProps } from "./Grid.types";

/** Equal columns that make room for themselves, without breakpoints. */
export function Grid({
  as = "div",
  min = "16rem",
  columns = 4,
  gap = 4,
  className,
  style,
  ...props
}: GridProps) {
  const Root = as as ElementType;

  return (
    <Root
      role={as === "ul" || as === "ol" ? "list" : undefined}
      className={cx("frog-columns", className)}
      style={
        {
          "--frog-columns-min": min,
          "--frog-columns-most": columns,
          "--frog-columns-gap": gap === 0 ? "0px" : `var(--frog-space-${gap})`,
          ...style,
        } as CSSProperties
      }
      {...props}
    />
  );
}
