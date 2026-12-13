import type { HTMLAttributes, ReactNode, Ref } from "react";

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
  ref?: Ref<HTMLDivElement>;
}
