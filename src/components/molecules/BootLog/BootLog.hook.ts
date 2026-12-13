"use client";

import { useEffect, useRef, useState } from "react";

import type { BootLogProps } from "./BootLog.types";

type BootLogHookProps = Pick<BootLogProps, "interval" | "delay" | "onDone"> & {
  total: number;
};

export function useBootLog({
  total,
  interval = 320,
  delay = 500,
  onDone,
}: BootLogHookProps) {
  const [count, setCount] = useState(0);
  const shownRef = useRef(0);
  const onDoneRef = useRef(onDone);

  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    const still = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const started = shownRef.current > 0;
    if (started && shownRef.current >= total) return;
    let timer: ReturnType<typeof setTimeout>;

    const next = () => {
      shownRef.current = still || interval === 0 ? total : shownRef.current + 1;
      setCount(shownRef.current);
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
