import type { HTMLAttributes, ReactNode, Ref } from "react";

export interface BootScreenProps extends Omit<
  HTMLAttributes<HTMLElement>,
  "title"
> {
  /** Name of the product at the top, such as a Logo. */
  title: ReactNode;
  /** Start up messages, one at a time. The last one is lit. */
  lines: readonly string[];
  /** Called by the start button, once every line is out. Show the app then, and move the focus into it. */
  onEnter: () => void;
  /** Fills the whole window, for the first screen of an app. Escape works from anywhere, and the start button takes the focus. */
  fullscreen?: boolean;
  /** Symbol before each line. */
  prompt?: string;
  /** Milliseconds between lines. */
  interval?: number;
  /** Milliseconds before the first line. */
  delay?: number;
  /** Accessible name of the screen. */
  label?: string;
  /** Text of the start button. */
  enterLabel?: string;
  /** Text of the button that shows every line at once. */
  skipLabel?: string;
  ref?: Ref<HTMLElement>;
}
