import type { HTMLAttributes, ReactNode, Ref } from "react";

import type { SlotElement } from "@/tools";

export interface TooltipProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "content" | "children"
> {
  /** A few words. Anything to press belongs in a `Popover`. With nothing, there is no tooltip. */
  content: ReactNode;
  side?: "top" | "bottom" | "right";
  /** Milliseconds the pointer rests before it shows. */
  delay?: number;
  /** One element that can take the focus, such as a `Button`. */
  children: SlotElement;
  ref?: Ref<HTMLDivElement>;
}
