"use client";

import { useImperativeHandle, useRef, useState } from "react";
import type { KeyboardEvent } from "react";

import { useControllableState } from "@/hooks";
import { plainText } from "@/tools";

import type { TreeItem, TreeViewProps } from "./TreeView.types";
import { visibleLines } from "./TreeView.utils";

const PAUSE = 600;

export function useTreeView({
  items,
  expanded: expandedValue,
  defaultExpanded = [],
  onExpandedChange,
  selected: selectedValue,
  defaultSelected = "",
  onSelect,
  ref,
}: Pick<
  TreeViewProps,
  | "items"
  | "expanded"
  | "defaultExpanded"
  | "onExpandedChange"
  | "selected"
  | "defaultSelected"
  | "onSelect"
  | "ref"
>) {
  const rootRef = useRef<HTMLUListElement>(null);
  useImperativeHandle(ref, () => rootRef.current!);
  const typed = useRef({ text: "", at: 0 });
  const [expanded, setExpanded] = useControllableState<readonly string[]>({
    value: expandedValue,
    defaultValue: defaultExpanded,
    onChange: (next) => onExpandedChange?.([...next]),
  });
  const [selected, setSelected] = useControllableState({
    value: selectedValue,
    defaultValue: defaultSelected,
    onChange: onSelect,
  });
  const [stop, setStop] = useState<string>();

  const isOpen = (id: string) => expanded.includes(id);
  const lines = visibleLines(items, isOpen);
  const isShown = (id?: string) => lines.some(({ item }) => item.id === id);
  const current = isShown(stop)
    ? stop
    : isShown(selected)
      ? selected
      : lines[0]?.item.id;

  const toggle = (id: string) =>
    setExpanded(
      isOpen(id) ? expanded.filter((other) => other !== id) : [...expanded, id],
    );
  const moveTo = (id?: string) => {
    if (id === undefined) return;
    setStop(id);
    const line = [
      ...rootRef.current!.querySelectorAll<HTMLElement>("[role=treeitem]"),
    ].find((element) => element.dataset.id === id);
    line?.focus();
  };
  const choose = (item: TreeItem) => {
    if (item.disabled) return;
    setStop(item.id);
    setSelected(item.id);
    if (item.children) toggle(item.id);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const index = lines.findIndex(({ item }) => item.id === current);
    const line = lines[index];
    if (!line) return;
    const { item, parent } = line;
    const opens = Boolean(item.children) && !item.disabled;

    const keys: Record<string, () => void> = {
      ArrowDown: () => moveTo(lines[index + 1]?.item.id),
      ArrowUp: () => moveTo(lines[index - 1]?.item.id),
      Home: () => moveTo(lines[0]?.item.id),
      End: () => moveTo(lines.at(-1)?.item.id),
      ArrowRight: () => {
        if (!opens) return;
        if (isOpen(item.id)) moveTo(item.children![0]?.id);
        else toggle(item.id);
      },
      ArrowLeft: () => {
        if (opens && isOpen(item.id)) toggle(item.id);
        else moveTo(parent);
      },
      Enter: () => choose(item),
      " ": () => choose(item),
    };
    const act = keys[event.key];
    if (act) {
      event.preventDefault();
      act();
      return;
    }
    if (event.key.length !== 1) return;
    const { text, at } = typed.current;
    const word = event.timeStamp - at < PAUSE ? text + event.key : event.key;
    typed.current = { text: word, at: event.timeStamp };
    const from = word.length > 1 ? index : index + 1;
    const next = [...lines.slice(from), ...lines.slice(0, from)].find((other) =>
      plainText(other.item.label).startsWith(plainText(word)),
    );
    moveTo(next?.item.id);
  };

  return { rootRef, current, selected, isOpen, choose, onKeyDown };
}
