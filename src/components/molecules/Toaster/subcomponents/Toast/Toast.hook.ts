"use client";

import { useEffect, useRef, useState } from "react";

import { LEAVING } from "../../Toaster.constants";
import { clocks, toast } from "../../Toaster.store";

/** Counts the time on screen, stopping while someone looks at it, and leaves with an animation. */
export function useToast(id: number, duration: number, paused: boolean) {
  const [before] = useState(() => clocks.get(id));
  const left = useRef(before?.left ?? duration);
  const [leaving, setLeaving] = useState(before?.leaving ?? false);

  useEffect(() => {
    clocks.set(id, { left: left.current, leaving });
    if (paused || leaving || !Number.isFinite(left.current)) return;
    const start = performance.now();
    const timer = setTimeout(() => setLeaving(true), left.current);
    return () => {
      clearTimeout(timer);
      left.current -= performance.now() - start;
      if (clocks.has(id)) clocks.set(id, { left: left.current, leaving });
    };
  }, [id, paused, leaving]);

  useEffect(() => {
    if (!leaving) return;
    const timer = setTimeout(() => toast.dismiss(id), LEAVING);
    return () => clearTimeout(timer);
  }, [leaving, id]);

  return {
    leaving,
    moved: before !== undefined,
    spent: Number.isFinite(duration)
      ? duration - (before?.left ?? duration)
      : 0,
    leave: () => {
      clocks.set(id, { left: left.current, leaving: true });
      setLeaving(true);
    },
  };
}
