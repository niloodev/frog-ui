"use client";

import type { ReactNode } from "react";

import type { ToastEntry, ToastOptions } from "./Toaster.types";

const NONE: readonly ToastEntry[] = [];
const WAITING = 20;

let entries = NONE;
let lastId = 0;
let shown = 3;
const readers = new Set<() => void>();

function set(next: readonly ToastEntry[]) {
  entries = next;
  readers.forEach((read) => read());
}

/** Time left and way out of each message, which outlive a move to another layer. */
export const clocks = new Map<number, { left: number; leaving: boolean }>();

export const toasts = {
  subscribe: (read: () => void) => {
    readers.add(read);
    return () => void readers.delete(read);
  },
  read: () => entries,
  readOnServer: () => NONE,
  /** How many are on screen. Only the ones behind them can be dropped. */
  show: (limit: number) => {
    shown = limit;
  },
};

/**
 * Shows a short message in the `Toaster`, from anywhere in the browser. Returns an id for `toast.dismiss`.
 * Past 20 waiting, the oldest of them is dropped.
 */
export function toast(message: ToastOptions | Exclude<ReactNode, object>) {
  if (typeof window === "undefined") return 0;
  const options =
    typeof message === "object" && message !== null
      ? message
      : { title: message };
  lastId += 1;
  const next = [...entries, { ...options, id: lastId }];
  set(next.length > shown + WAITING ? next.toSpliced(shown, 1) : next);
  return lastId;
}

/** Takes one message away, or all of them. */
toast.dismiss = (id?: number) => {
  if (id === undefined) clocks.clear();
  else clocks.delete(id);
  set(id === undefined ? NONE : entries.filter((entry) => entry.id !== id));
};
