"use client";

import { useSyncExternalStore } from "react";

const opened: HTMLElement[] = [];
const readers = new Set<() => void>();
const tell = () => readers.forEach((read) => read());

const subscribe = (read: () => void) => {
  readers.add(read);
  return () => void readers.delete(read);
};

/** Says that a modal is open, until the function it returns is called. */
export function enterModal(element: HTMLElement) {
  opened.push(element);
  tell();
  return () => {
    opened.splice(opened.indexOf(element), 1);
    tell();
  };
}

/** The modal in front, outside of which the browser takes no presses. */
export function useTopModal() {
  return useSyncExternalStore(
    subscribe,
    () => opened.at(-1),
    () => undefined,
  );
}
