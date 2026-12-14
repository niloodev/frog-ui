import type { HTMLAttributes, ReactNode, Ref } from "react";

import type { TopbarProps } from "@/components/molecules";
import type { DataAttributes } from "@/tools";

/** `--frog-shell-width` on it, or above it, limits how wide the page and the sidebar get. */
export interface AppShellProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "title"
> {
  /** Start of the bar, usually a `Logo`. */
  brand?: ReactNode;
  /** Center of the bar, such as a path. */
  title?: ReactNode;
  /** End of the bar: links, a search, a person. */
  actions?: ReactNode;
  /** Beside the page where there is room, behind a button where there is not. */
  sidebar?: ReactNode;
  footer?: ReactNode;
  /** First link of the page, for who comes by keyboard. */
  skipLabel?: string;
  /** Name of the sidebar, and of the button and the drawer it becomes on narrow screens. */
  menuLabel?: string;
  /** Goes to the bar on top, such as `flush` or `data-tauri-drag-region` for a window without a frame. From code you trust: it reaches the DOM as is. */
  topbarProps?: Omit<TopbarProps, "brand" | "title" | "children" | "sticky"> &
    DataAttributes;
  ref?: Ref<HTMLDivElement>;
}
