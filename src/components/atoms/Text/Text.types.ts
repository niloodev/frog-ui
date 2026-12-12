import type { HTMLAttributes, Ref } from "react";

export type TextElement =
  "p" | "span" | "div" | "strong" | "small" | "figcaption";
export type TextSize = "xs" | "sm" | "md" | "lg";
export type TextColor = "strong" | "body" | "dim" | "accent" | "danger";

export interface TextProps extends Omit<HTMLAttributes<HTMLElement>, "color"> {
  as?: TextElement;
  size?: TextSize;
  color?: TextColor;
  /** Cuts the text in one line with an ellipsis. */
  truncate?: boolean;
  ref?: Ref<HTMLElement>;
}
