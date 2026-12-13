import type { HTMLAttributes, ReactNode, Ref } from "react";

export interface TreeItem {
  id: string;
  label: string;
  /** Without one, folders and files get theirs. */
  icon?: ReactNode;
  /** More about it, at the end of the line. */
  note?: ReactNode;
  disabled?: boolean;
  /** Even empty, makes it a folder. */
  children?: readonly TreeItem[];
}

export interface TreeViewProps extends Omit<
  HTMLAttributes<HTMLUListElement>,
  "onSelect" | "children"
> {
  /** Accessible name. */
  label: string;
  items: readonly TreeItem[];
  /** Ids of the open folders. */
  expanded?: readonly string[];
  defaultExpanded?: readonly string[];
  onExpandedChange?: (expanded: string[]) => void;
  selected?: string;
  defaultSelected?: string;
  onSelect?: (id: string) => void;
  ref?: Ref<HTMLUListElement>;
}
