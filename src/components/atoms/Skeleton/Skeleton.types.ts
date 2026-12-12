import type { HTMLAttributes, Ref } from "react";

export interface SkeletonProps extends HTMLAttributes<HTMLSpanElement> {
  /** `text` takes the height of the surrounding text. */
  shape?: "text" | "block";
  /** Goes straight to CSS: never pass text typed by strangers. */
  width?: number | string;
  /** Same care as `width`. */
  height?: number | string;
  ref?: Ref<HTMLSpanElement>;
}
