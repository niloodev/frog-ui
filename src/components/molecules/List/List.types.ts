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
  /** `number` counts the items, for steps in order, and makes it an `<ol>`. */
  marker?: "caret" | "dot" | "number" | "none";
  ref?: Ref<HTMLUListElement | HTMLOListElement>;
}
