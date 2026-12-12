import type { HTMLAttributes, Ref } from "react";

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type HeadingSize = "sm" | "md" | "lg" | "xl" | "display";

export interface HeadingProps extends Omit<
  HTMLAttributes<HTMLHeadingElement>,
  "color"
> {
  /** Place in the page outline. */
  level?: HeadingLevel;
  /** Visual size, independent of the level. `display` is for a single word. */
  size?: HeadingSize;
  color?: "strong" | "accent";
  /** Lights the text, in the accent color. */
  glow?: boolean;
  /** Symbol before the text, such as `$` or `>`. Hidden from screen readers. */
  prompt?: string;
  /** Adds a blinking cursor at the end. One per screen. */
  cursor?: boolean;
  ref?: Ref<HTMLHeadingElement>;
}
