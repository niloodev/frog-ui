import type { HTMLAttributes, Ref } from "react";

export interface ScanlinesProps extends HTMLAttributes<HTMLDivElement> {
  /** Covers the whole window instead of the positioned parent. */
  fixed?: boolean;
  /** Darkens the corners, like a curved screen. */
  vignette?: boolean;
  ref?: Ref<HTMLDivElement>;
}
