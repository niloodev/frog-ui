import type { HTMLAttributes, ReactNode, Ref } from "react";

import type { SlotElement } from "@/tools";

export interface PopoverProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "title" | "children"
> {
  /** Element that opens it, such as a `Button`. */
  trigger: SlotElement;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Names it. Without one, pass `aria-label`. */
  title?: ReactNode;
  side?: "top" | "bottom";
  /** Edge of the trigger it lines up with. */
  align?: "start" | "center" | "end";
  /** A function receives `close`. */
  children: ReactNode | ((close: () => void) => ReactNode);
  ref?: Ref<HTMLDivElement>;
}
