import type { HTMLAttributes, Ref } from "react";

export interface BootLogProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
> {
  /** The last one is lit. */
  lines: readonly string[];
  /** Symbol before each line. */
  prompt?: string;
  /** Milliseconds between lines. */
  interval?: number;
  /** Milliseconds before the first line. */
  delay?: number;
  /** Keeps the final height from the start, so nothing around it moves. */
  reserve?: boolean;
  onDone?: () => void;
  ref?: Ref<HTMLDivElement>;
}
