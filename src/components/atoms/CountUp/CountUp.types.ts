import type { HTMLAttributes, Ref } from "react";

export interface CountUpProps extends Omit<
  HTMLAttributes<HTMLSpanElement>,
  "children"
> {
  to: number;
  from?: number;
  /** Milliseconds from start to end. */
  duration?: number;
  /** Writes the number, such as `(value) => value.toLocaleString()`. */
  format?: (value: number) => string;
  ref?: Ref<HTMLSpanElement>;
}
