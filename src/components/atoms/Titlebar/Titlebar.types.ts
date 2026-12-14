import type { HTMLAttributes, ReactNode, Ref } from "react";

export interface TitlebarProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "title"
> {
  /** Text of the bar, such as a path or a command. Long text is cut. */
  title: ReactNode;
  /** Id of the title, so the region under the bar can be named by it. */
  titleId?: string;
  /** Element at the end, such as a StatusDot or a button. */
  aside?: ReactNode;
  /** The three dots of a window at the start, only decoration. Without them the title reads as a label: one to three words. */
  dots?: boolean;
  /** For a window without a frame: the end touches the right edge, and its last element (group the window buttons in it) fills the height; the last button turns red on hover. Presses on the title reach the bar. */
  flush?: boolean;
  ref?: Ref<HTMLDivElement>;
}
