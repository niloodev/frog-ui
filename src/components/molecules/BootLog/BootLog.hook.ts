"use client";

import { useEffect, useRef, useState } from "react";

import type { BootLogProps } from "./BootLog.types";

type BootLogHookProps = Pick<
  BootLogProps,
  "interval" | "delay" | "onDone" | "onLine"
> & {
  total: number;
};

export function useBootLog({
  total,
  interval = 320,
  delay = 500,
  onDone,
  onLine,
}: BootLogHookProps) {
  const [count, setCount] = useState(0);
  const shownRef = useRef(0);
  const onDoneRef = useRef(onDone);
  const onLineRef = useRef(onLine);

  useEffect(() => {
    onDoneRef.current = onDone;
    onLineRef.current = onLine;
  }, [onDone, onLine]);

  useEffect(() => {
    const still = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const started = shownRef.current > 0;
    if (started && shownRef.current >= total) return;
    let timer: ReturnType<typeof setTimeout>;

    const next = () => {
      const shown =
        still || interval === 0 ? total : Math.min(total, shownRef.current + 1);
      if (shown > shownRef.current) onLineRef.current?.(shown);
      shownRef.current = shown;
      setCount(shown);
      if (shownRef.current < total) timer = setTimeout(next, interval);
      else onDoneRef.current?.();
    };

    timer = setTimeout(
      next,
      still || interval === 0 ? 0 : started ? interval : delay,
    );
    return () => clearTimeout(timer);
  }, [total, interval, delay]);

  return count;
}
