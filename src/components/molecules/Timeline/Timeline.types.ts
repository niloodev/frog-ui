import type {
  HTMLAttributes,
  LiHTMLAttributes,
  OlHTMLAttributes,
  Ref,
} from "react";

export interface TimelineProps extends OlHTMLAttributes<HTMLOListElement> {
  /** `lit` glows from the top, for the main line. `plain` is for a line inside an item. */
  variant?: "lit" | "plain";
  ref?: Ref<HTMLOListElement>;
}

export interface TimelineItemProps extends LiHTMLAttributes<HTMLLIElement> {
  /** Props of the element after the marker. */
  contentProps?: HTMLAttributes<HTMLDivElement>;
  ref?: Ref<HTMLLIElement>;
}
