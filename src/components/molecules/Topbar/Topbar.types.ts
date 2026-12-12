import type { HTMLAttributes, ReactNode, Ref } from "react";

export interface TopbarProps extends Omit<
  HTMLAttributes<HTMLElement>,
  "title"
> {
  /** Start of the bar. Without it, the dots of a window. */
  brand?: ReactNode;
  /** Text in the center, such as a path. Hidden when there is no room. */
  title?: ReactNode;
  /** Stays at the top while the page scrolls. */
  sticky?: boolean;
  ref?: Ref<HTMLElement>;
}
