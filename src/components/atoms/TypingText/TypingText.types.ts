import type { HTMLAttributes, Ref } from "react";

export interface TypingTextProps extends Omit<
  HTMLAttributes<HTMLSpanElement>,
  "children"
> {
  text: string;
  /** Milliseconds per character. */
  speed?: number;
  /** Characters typed at each step. Raise it for long text. */
  chunk?: number;
  /** Milliseconds before the first character. */
  delay?: number;
  cursor?: boolean;
  onDone?: () => void;
  ref?: Ref<HTMLSpanElement>;
}
