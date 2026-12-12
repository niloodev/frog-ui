"use client";

import type { KeyboardEvent } from "react";

const MOVES: Record<string, (index: number, count: number) => number> = {
  ArrowRight: (index, count) => (index + 1) % count,
  ArrowLeft: (index, count) => (index - 1 + count) % count,
  Home: () => 0,
  End: (_, count) => count - 1,
};

/** Arrow, Home and End keys move the focus among the enabled items of a row. */
export function useRovingFocus(selector: string) {
  return (event: KeyboardEvent<HTMLElement>) => {
    const move = MOVES[event.key];
    if (!move || event.altKey || event.ctrlKey || event.metaKey) return;
    const items = [
      ...event.currentTarget.querySelectorAll<HTMLElement>(selector),
    ].filter((item) => !item.matches(":disabled"));
    const index = items.findIndex((item) => item === event.target);
    if (index < 0) return;
    event.preventDefault();
    items[move(index, items.length)]?.focus();
  };
}
