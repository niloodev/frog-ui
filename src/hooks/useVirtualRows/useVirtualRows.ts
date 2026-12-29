"use client";

import { useLayoutEffect, useRef, useState } from "react";
import type { FocusEvent, KeyboardEvent, RefObject } from "react";

import { FOCUSABLE } from "@/tools";

const SPARE = 8;
const GUESS = 44;

export interface VirtualRowsOptions {
  /** How many rows there are in all. */
  count: number;
  /** Element that scrolls, with the rows inside. */
  scrollRef: RefObject<HTMLElement | null>;
  /** Draws every row when off. */
  enabled: boolean;
  /** Measures the rows again when it changes, such as the size of the table. */
  measureKey?: unknown;
}

/** Lines to draw: the row numbers, and the room each gap between them takes. */
export interface VirtualLine {
  index: number;
  /** Pixels of the rows left out before this one. */
  gapBefore: number;
}

/** Which rows are in sight in a scrolling box, so only those are drawn. Every row has the same height. */
export function useVirtualRows({
  count,
  scrollRef,
  enabled,
  measureKey,
}: VirtualRowsOptions) {
  const [view, setView] = useState({
    top: 0,
    height: 0,
    rowHeight: GUESS,
    offset: 0,
    headTop: 0,
    atEnd: false,
  });
  const [pinned, setPinned] = useState<number>();
  const frame = useRef(0);

  useLayoutEffect(() => {
    const box = scrollRef.current;
    if (!enabled || !box) return;
    const measure = () => {
      const first = box.querySelector<HTMLElement>("[data-row-index]");
      const head = box.querySelector<HTMLElement>("thead");
      const read = {
        top: box.scrollTop,
        height: box.clientHeight,
        rowHeight: first?.offsetHeight ?? 0,
        offset: (head?.offsetHeight ?? 0) + (head?.offsetTop ?? 0),
        headTop: head?.offsetTop ?? 0,
        atEnd:
          box.scrollHeight > 0 &&
          box.scrollTop + box.clientHeight >= box.scrollHeight - 1,
      };
      setView((last) => {
        const next = { ...read, rowHeight: read.rowHeight || last.rowHeight };
        const isSame = (Object.keys(next) as (keyof typeof next)[]).every(
          (key) => Math.abs(Number(next[key]) - Number(last[key])) < 1,
        );
        return isSame ? last : next;
      });
    };
    const onResize = () => {
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(measure);
    };
    measure();
    const sizes = new ResizeObserver(onResize);
    sizes.observe(box);
    box.addEventListener("scroll", measure, { passive: true });
    return () => {
      cancelAnimationFrame(frame.current);
      sizes.disconnect();
      box.removeEventListener("scroll", measure);
    };
  }, [enabled, scrollRef, measureKey, count]);

  if (!enabled) {
    return {
      lines: Array.from({ length: count }, (_, index) => ({
        index,
        gapBefore: 0,
      })),
      gapAfter: 0,
      sight: [0, count - 1] as const,
      focusProps: {},
    };
  }

  const { top, height, rowHeight, offset, headTop, atEnd } = view;
  const firstSeen = Math.min(
    count - 1,
    Math.max(0, Math.ceil((top - headTop) / rowHeight)),
  );
  const lastSeen = atEnd
    ? count - 1
    : Math.min(
        count - 1,
        Math.max(
          firstSeen,
          Math.floor((top - offset + height) / rowHeight) - 1,
        ),
      );
  const first = Math.max(0, Math.floor((top - offset) / rowHeight) - SPARE);
  const last = Math.min(
    count - 1,
    Math.ceil((top - offset + Math.max(height, rowHeight * 12)) / rowHeight) +
      SPARE,
  );
  const indexes = Array.from(
    { length: Math.max(0, last - first + 1) },
    (_, step) => first + step,
  );
  const pin = pinned !== undefined && pinned < count ? pinned : undefined;
  if (pin !== undefined && (pin < first || pin > last)) {
    indexes.push(pin);
    indexes.sort((one, two) => one - two);
  }

  let previous = -1;
  const lines: VirtualLine[] = indexes.map((index) => {
    const gapBefore = (index - previous - 1) * rowHeight;
    previous = index;
    return { index, gapBefore };
  });

  return {
    lines,
    gapAfter: Math.max(0, count - 1 - previous) * rowHeight,
    /** First and last rows fully in sight, counted from 0. */
    sight: [firstSeen, lastSeen] as const,
    /** Keeps the row with the focus drawn, wherever the box scrolls. */
    focusProps: {
      onFocus: (event: FocusEvent<HTMLElement>) => {
        const row = (event.target as Element).closest<HTMLElement>(
          "[data-row-index]",
        );
        if (row) setPinned(Number(row.dataset.rowIndex));
      },
      /** Tab from a row scrolled wholly out of sight lands on the rows in sight, not beside the old one. */
      onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
        if (event.key !== "Tab" || pin === undefined) return;
        if (pin >= firstSeen - 1 && pin <= lastSeen + 1) return;
        const row = scrollRef.current?.querySelector<HTMLElement>(
          `[data-row-index="${event.shiftKey ? lastSeen : firstSeen}"]`,
        );
        const inside = [
          ...(row?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []),
        ];
        const target = row?.matches(FOCUSABLE)
          ? row
          : event.shiftKey
            ? inside.at(-1)
            : inside[0];
        if (!target) return;
        event.preventDefault();
        target.focus();
      },
      onBlur: (event: FocusEvent<HTMLElement>) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setPinned(undefined);
      },
    },
  };
}
