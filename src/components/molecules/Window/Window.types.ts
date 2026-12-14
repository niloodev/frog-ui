import type { HTMLAttributes, ReactNode, Ref } from "react";

import type { TitlebarProps } from "@/components/atoms";
import type { DataAttributes } from "@/tools";

export interface WindowProps extends Omit<
  HTMLAttributes<HTMLElement>,
  "title"
> {
  /** Names the region, such as a path or a command. */
  title: string;
  /** Element at the end of the title bar, such as a StatusDot. */
  aside?: ReactNode;
  /** Status bar at the bottom. */
  footer?: ReactNode;
  /** Removes the inner spacing, for content that reaches the edges. */
  flush?: boolean;
  /** Goes to the title bar, such as `{ flush: true, dots: false }` for a window without a frame. From code you trust: it reaches the DOM as is. */
  titlebarProps?: Omit<TitlebarProps, "title" | "titleId" | "aside"> &
    DataAttributes;
  /** Lights the border, for the window in focus. */
  active?: boolean;
  ref?: Ref<HTMLElement>;
}
