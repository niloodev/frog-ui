import type { HTMLAttributes, ReactNode, Ref } from "react";

import type { Tone } from "@/tools";

export interface ProgressBarProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
> {
  /** Leave it out while the total is unknown. */
  value?: number;
  max?: number;
  /** Visible name. Without it, pass `aria-label`. */
  label?: ReactNode;
  /** Text at the end, such as "7 / 24 eps". `true` shows the percentage. */
  valueText?: string | boolean;
  /** `segments` lights up cells, `bar` is a thin line for dense places. */
  variant?: "segments" | "bar";
  /** How many cells the `segments` variant has. */
  segments?: number;
  size?: "sm" | "md" | "lg";
  tone?: Tone;
  ref?: Ref<HTMLDivElement>;
}
