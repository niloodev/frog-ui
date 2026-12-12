import type { HTMLAttributes, ReactNode, Ref } from "react";

import type { Tone } from "@/tools";

export interface StatTileProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
> {
  label: string;
  value: ReactNode;
  unit?: ReactNode;
  icon?: ReactNode;
  /** Comparison with another period. Say the direction in words or signs. */
  trend?: ReactNode;
  /** Recent history. Decorative: the last bar is the current value, and the oldest ones leave when there is no room. */
  bars?: readonly number[];
  tone?: Tone;
  ref?: Ref<HTMLDivElement>;
}
