"use client";

import {
  useImperativeHandle,
  useLayoutEffect,
  useReducer,
  useRef,
} from "react";

import { useControllableState } from "@/hooks";

import type { AccordionItem, AccordionProps } from "./Accordion.types";

export function useAccordion({
  items,
  value,
  defaultValue = [],
  onValueChange,
  single,
  ref,
}: Pick<
  AccordionProps,
  "items" | "value" | "defaultValue" | "onValueChange" | "single" | "ref"
>) {
  const [open, setOpen] = useControllableState<readonly string[]>({
    value,
    defaultValue,
    onChange: (next) => onValueChange?.([...next]),
  });

  const rootRef = useRef<HTMLDivElement>(null);
  const [moves, countMove] = useReducer((count: number) => count + 1, 0);
  useImperativeHandle(ref, () => rootRef.current!);

  useLayoutEffect(() => {
    if (moves === 0) return;
    items.forEach(({ id }, index) => {
      const details = rootRef.current?.children[index] as HTMLDetailsElement;
      if (details.open !== open.includes(id)) details.open = open.includes(id);
    });
  }, [moves, items, open]);

  const setItem = (id: string, next: boolean) => {
    if (next === open.includes(id)) return;
    const others = open.filter((other) => other !== id);
    setOpen(next ? [...(single ? [] : others), id] : others);
  };

  return {
    rootRef,
    isOpen: (id: string) => open.includes(id),
    setItem,
    /** The browser opens one by itself when someone searches the page. */
    followBrowser: (item: AccordionItem, next: boolean) => {
      if (next === open.includes(item.id)) return;
      if (!item.disabled) setItem(item.id, next);
      countMove();
    },
  };
}
