import type { HTMLAttributes, Ref } from "react";

export type SpinnerVariant = "blocks" | "line" | "tape";
export type SpinnerSize = "sm" | "md" | "lg";

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  /** Announced to screen readers. Pass `null` when text nearby already says it. */
  label?: string | null;
  /** `blocks` runs in a ring, `line` turns like a cursor, `tape` goes back and forth. */
  variant?: SpinnerVariant;
  size?: SpinnerSize;
  ref?: Ref<HTMLSpanElement>;
}
