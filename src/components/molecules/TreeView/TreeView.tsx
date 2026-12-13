"use client";

import {
  ChevronRightIcon,
  FileIcon,
  FolderIcon,
  FolderOpenIcon,
} from "@/components/atoms";
import { cx, mergeProps } from "@/tools";

import { useTreeView } from "./TreeView.hook";
import type { TreeItem, TreeViewProps } from "./TreeView.types";

const holds = (item: TreeItem, id: string): boolean =>
  item.children?.some((child) => child.id === id || holds(child, id)) ?? false;

/** Things inside of things, such as folders. The arrow keys walk through them. */
export function TreeView({
  label,
  items,
  expanded,
  defaultExpanded,
  onExpandedChange,
  selected,
  defaultSelected,
  onSelect,
  className,
  ref,
  ...props
}: TreeViewProps) {
  const { rootRef, onKeyDown, ...tree } = useTreeView({
    items,
    expanded,
    defaultExpanded,
    onExpandedChange,
    selected,
    defaultSelected,
    onSelect,
    ref,
  });

  const renderItem = (item: TreeItem, level: number) => {
    const isOpen = item.children ? tree.isOpen(item.id) : undefined;
    const hasGroup = isOpen && item.children!.length > 0;
    return (
      <li key={item.id} role="none" className="frog-tree__item">
        <div
          role="treeitem"
          aria-expanded={isOpen}
          aria-level={level}
          data-holds={
            (isOpen === false && holds(item, tree.selected)) || undefined
          }
          aria-selected={item.id === tree.selected}
          aria-disabled={item.disabled || undefined}
          data-id={item.id}
          tabIndex={item.id === tree.current ? 0 : -1}
          className="frog-tree__line"
          onClick={() => tree.choose(item)}
        >
          <span className="frog-tree__twist" aria-hidden="true">
            {item.children && <ChevronRightIcon />}
          </span>
          <span className="frog-tree__icon" aria-hidden="true">
            {item.icon ??
              (item.children ? (
                isOpen ? (
                  <FolderOpenIcon />
                ) : (
                  <FolderIcon />
                )
              ) : (
                <FileIcon />
              ))}
          </span>
          <span className="frog-tree__label" title={item.label}>
            {item.label}
          </span>{" "}
          {item.note !== undefined && (
            <span className="frog-tree__note">{item.note}</span>
          )}
        </div>
        {hasGroup && (
          <ul role="group" className="frog-tree__group">
            {item.children!.map((child) => renderItem(child, level + 1))}
          </ul>
        )}
      </li>
    );
  };

  return (
    <ul
      ref={rootRef}
      role="tree"
      aria-label={label}
      {...props}
      {...mergeProps(props, { onKeyDown })}
      className={cx("frog-tree", className)}
    >
      {items.map((item) => renderItem(item, 1))}
    </ul>
  );
}
