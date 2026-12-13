import type { HTMLAttributes, ReactNode, Ref } from "react";

export interface DescriptionItem {
  /** Only for items that may change places. */
  id?: string | number;
  label: ReactNode;
  value: ReactNode;
}

export interface DescriptionListProps extends Omit<
  HTMLAttributes<HTMLDListElement>,
  "children"
> {
  items: readonly DescriptionItem[];
  /** `row` keeps the value beside its name, where there is room. */
  direction?: "row" | "column";
  /** Most columns of facts, side by side. */
  columns?: 1 | 2 | 3 | 4;
  /** Lines between the facts. */
  divided?: boolean;
  ref?: Ref<HTMLDListElement>;
}
