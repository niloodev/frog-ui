"use client";

import { useEffect, useRef, useState } from "react";

const waiting = new Set<() => void>();
let fields = 0;
let pressed = false;

const finish = () => {
  const runs = [...waiting];
  waiting.clear();
  runs.forEach((run) => run());
};
const press = () => {
  pressed = true;
};
const release = () => {
  pressed = false;
  if (waiting.size > 0) setTimeout(finish);
};
const WATCHED = [
  ["pointerdown", press],
  ["mousedown", press],
  ["pointerup", release],
  ["pointercancel", release],
  ["mouseup", release],
  ["dragend", release],
  ["click", finish],
] as const;

function watch() {
  fields += 1;
  if (fields > 1) return;
  for (const [name, run] of WATCHED) document.addEventListener(name, run, true);
}

function unwatch() {
  fields -= 1;
  if (fields > 0) return;
  pressed = false;
  for (const [name, run] of WATCHED)
    document.removeEventListener(name, run, true);
}

/** Blur handler that lets a press end first, so what it changes does not move the target away. */
export function useLateBlur(onLeave: () => void) {
  const latest = useRef(onLeave);
  const [run] = useState(() => () => latest.current());

  useEffect(() => {
    latest.current = onLeave;
  });

  useEffect(() => {
    watch();
    return () => {
      waiting.delete(run);
      unwatch();
    };
  }, [run]);

  return () => {
    if (pressed) waiting.add(run);
    else run();
  };
}
