import type { HTMLAttributes, Ref } from "react";

import type { Tone } from "@/tools";

export interface SparklineProps extends Omit<
  HTMLAttributes<HTMLSpanElement>,
  "children"
> {
  values: readonly number[];
  /** Says what happened, such as "Saves, up 12% this week". */
  label: string;
  tone?: Tone;
  /** Washes the space under the line. */
  area?: boolean;
  /** Lowest value of the drawing. Without it, the lowest of the values. */
  min?: number;
  max?: number;
  ref?: Ref<HTMLSpanElement>;
}
