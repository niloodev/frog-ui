import type { HTMLAttributes, Ref } from "react";

export type StackGap = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export interface StackProps extends HTMLAttributes<HTMLElement> {
  as?: "div" | "section" | "header" | "footer" | "form" | "ul" | "ol" | "li";
  /** `row` breaks into more lines when there is no room. */
  direction?: "column" | "row";
  /** Step of the spacing scale between the items. */
  gap?: StackGap;
  align?: "start" | "center" | "end" | "stretch" | "baseline";
  justify?: "start" | "center" | "end" | "between";
  ref?: Ref<HTMLElement>;
}
