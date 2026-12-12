import type { HTMLAttributes, Ref, RefObject } from "react";

export interface ScrollMeterProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
> {
  /** Element that scrolls. Without it, the page. With it, the meter sits inside its positioned parent. */
  target?: RefObject<HTMLElement | null>;
  label?: string;
  unit?: string;
  segments?: number;
  /** Share of the first screen to scroll before it appears, from 0 to 1. */
  appearAfter?: number;
  ref?: Ref<HTMLDivElement>;
}
