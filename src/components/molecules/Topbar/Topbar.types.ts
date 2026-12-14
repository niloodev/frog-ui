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
  /** For a window without a frame: full width, the end touches the right edge, and its last child (group the window buttons in it) fills the height; the last button turns red on hover. Presses on the empty bar and the title reach the `<header>`. */
  flush?: boolean;
  ref?: Ref<HTMLElement>;
}
