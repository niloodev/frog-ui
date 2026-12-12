import type { HTMLAttributes, Ref } from "react";

export interface GridBackgroundProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
> {
  /** Light that follows the pointer. */
  interactive?: boolean;
  /** Slides slowly and leans away from the pointer. */
  drift?: boolean;
  /** Covers the whole window instead of the positioned parent. */
  fixed?: boolean;
  /** Dissolves the edges. */
  fade?: boolean;
  ref?: Ref<HTMLDivElement>;
}
