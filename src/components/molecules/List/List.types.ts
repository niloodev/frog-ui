import type { HTMLAttributes, ReactNode, Ref } from "react";

export interface ListItem {
  id?: string | number;
  content: ReactNode;
}

export interface ListProps extends Omit<
  HTMLAttributes<HTMLUListElement>,
  "children"
> {
  /** Plain text, or an object with an `id` for anything else. */
  items: readonly (ListItem | string)[];
  marker?: "caret" | "dot" | "none";
  ref?: Ref<HTMLUListElement>;
}
