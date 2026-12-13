import type { HTMLAttributes, Ref } from "react";

import type { StackGap } from "@/components/atoms/Stack";

export interface GridProps extends HTMLAttributes<HTMLElement> {
  as?: "div" | "section" | "ul" | "ol";
  /** Narrowest a column gets, such as `16rem`. There are as many as fit. Needs to come from a source you trust. */
  min?: string;
  /** Most columns it makes. */
  columns?: number;
  /** Step of the spacing scale between the items. */
  gap?: StackGap;
  ref?: Ref<HTMLElement>;
}
