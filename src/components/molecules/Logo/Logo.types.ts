import type { HTMLAttributes, ReactNode, Ref } from "react";

export interface LogoProps extends Omit<
  HTMLAttributes<HTMLSpanElement>,
  "children"
> {
  /** Name written beside the mark. */
  name: string;
  /** Replaces the frog. */
  mark?: ReactNode;
  size?: "sm" | "md" | "lg";
  /** Cursor after the name. */
  cursor?: boolean;
  ref?: Ref<HTMLSpanElement>;
}
