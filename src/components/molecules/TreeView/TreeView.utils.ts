import type { TreeItem } from "./TreeView.types";

export interface TreeLine {
  item: TreeItem;
  parent?: string;
}

/** Lines someone sees, from top to bottom. */
export function visibleLines(
  items: readonly TreeItem[],
  isOpen: (id: string) => boolean,
  parent?: string,
): TreeLine[] {
  return items.flatMap((item) => [
    { item, parent },
    ...(item.children && isOpen(item.id)
      ? visibleLines(item.children, isOpen, item.id)
      : []),
  ]);
}
