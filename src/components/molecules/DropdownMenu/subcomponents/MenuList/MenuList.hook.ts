"use client";

import { useEffect, useRef } from "react";
import type { KeyboardEvent } from "react";

const PAUSE = 500;

const MOVES: Record<string, (index: number, count: number) => number> = {
  ArrowDown: (index, count) => (index + 1) % count,
  ArrowUp: (index, count) => (index - 1 + count) % count,
  Home: () => 0,
  End: (_, count) => count - 1,
};

/** Arrows, Home, End and the first letters of a name move the focus. */
export function useMenuList(onLeave: () => void) {
  const listRef = useRef<HTMLDivElement>(null);
  const typed = useRef({ text: "", at: 0 });

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>("[data-item]")?.focus();
  }, []);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "Tab") return onLeave();

    const items = [
      ...event.currentTarget.querySelectorAll<HTMLElement>("[data-item]"),
    ];
    const index = items.indexOf(event.target as HTMLElement);
    const move = MOVES[event.key];
    if (move) {
      event.preventDefault();
      items[move(index, items.length)]?.focus();
      return;
    }
    if (event.key.length !== 1 || event.key === " ") return;

    const { text, at } = typed.current;
    const next =
      (event.timeStamp - at < PAUSE ? text : "") + event.key.toLowerCase();
    typed.current = { text: next, at: event.timeStamp };
    const from = next.length > 1 ? index : index + 1;
    [...items.slice(from), ...items.slice(0, from)]
      .find((item) => item.dataset.item!.toLowerCase().startsWith(next))
      ?.focus();
  };

  return { listRef, onKeyDown };
}
