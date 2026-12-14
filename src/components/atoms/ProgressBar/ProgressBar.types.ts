import type { HTMLAttributes, ReactNode, Ref } from "react";

import type { Tone } from "@/tools";

export interface ProgressBarProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
> {
  /** Leave it out while loading, and the bar runs. When the total is not known yet, use `ongoing`. */
  value?: number;
  max?: number;
  /** Visible name. Without it, pass `aria-label`. */
  label?: ReactNode;
  /** Text at the end, such as "7 / 24 eps". `true` shows the percentage. */
  valueText?: string | boolean;
  /** `segments` lights up cells, `bar` is a thin line for dense places. */
  variant?: "segments" | "bar";
  /** The total is not known yet, such as a series still airing: the light fades out and stays still. Not the same as loading. */
  ongoing?: boolean;
  /** Read aloud when `ongoing` and there is no `valueText`. */
  ongoingLabel?: string;
  /** How many cells the `segments` variant has. */
  segments?: number;
  size?: "sm" | "md" | "lg";
  tone?: Tone;
  ref?: Ref<HTMLDivElement>;
}
