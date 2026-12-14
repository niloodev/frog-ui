import type { HTMLAttributes, ReactNode, Ref } from "react";

export interface LogoProps extends Omit<
  HTMLAttributes<HTMLSpanElement>,
  "children"
> {
  /** Name written beside the mark. */
  name: string;
  /** Replaces the frog. An `svg` or `img` fills the tile, whatever its own size. */
  mark?: ReactNode;
  /** `xl` is for an opening screen. */
  size?: "sm" | "md" | "lg" | "xl";
  /** Cursor after the name. */
  cursor?: boolean;
  ref?: Ref<HTMLSpanElement>;
}
