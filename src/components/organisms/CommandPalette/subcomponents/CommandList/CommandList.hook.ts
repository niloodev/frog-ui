"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { KeyboardEvent } from "react";

import type { CommandItem } from "../../CommandPalette.types";
import { findCommands, groupCommands } from "../../CommandPalette.utils";

interface CommandListOptions {
  items: readonly CommandItem[];
  limit: number;
  onClose: () => void;
}

export function useCommandList({ items, limit, onClose }: CommandListOptions) {
  const id = useId();
  const listRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const { left, groups, shown, places } = useMemo(() => {
    const found = findCommands(items, query);
    const groups = groupCommands(found.slice(0, limit));
    const shown = groups.flatMap(({ entries }) => entries);
    const places = new Map(shown.map((item, index) => [item, index]));
    return { left: found.length - shown.length, groups, shown, places };
  }, [items, query, limit]);
  const current = Math.min(active, shown.length - 1);

  useEffect(() => {
    listRef.current
      ?.querySelector("[aria-selected='true']")
      ?.scrollIntoView?.({ block: "nearest" });
  }, [current, query]);

  const choose = (item: CommandItem) => {
    onClose();
    item.onSelect?.();
  };

  return {
    id,
    listRef,
    query,
    groups,
    current: shown[current],
    optionId: (item: CommandItem) => `${id}-${places.get(item)}`,
    left,
    type: (text: string) => {
      setQuery(text);
      setActive(0);
    },
    point: (item: CommandItem) => setActive(places.get(item)!),
    choose,
    onKeyDown: (event: KeyboardEvent) => {
      if (event.nativeEvent.isComposing || shown.length === 0) return;
      const moves: Record<string, number> = {
        ArrowDown: (current + 1) % shown.length,
        ArrowUp: (current - 1 + shown.length) % shown.length,
        PageDown: Math.min(shown.length - 1, current + 8),
        PageUp: Math.max(0, current - 8),
      };
      const next = moves[event.key];
      if (next !== undefined) {
        event.preventDefault();
        setActive(next);
      }
      if (event.key !== "Enter") return;
      event.preventDefault();
      listRef.current
        ?.querySelector<HTMLElement>("[aria-selected='true']")
        ?.click();
    },
  };
}
