"use client";

import { useEffect, useState } from "react";
import type { RefObject } from "react";

const WIDE = "(width >= 64rem)";

export function useScrollMeter(
  appearAfter: number,
  target?: RefObject<HTMLElement | null>,
) {
  const [state, setState] = useState({ percent: 0, visible: false });

  useEffect(() => {
    const element = target?.current ?? document.documentElement;
    const source = target?.current ?? window;
    const wide = window.matchMedia(WIDE);
    let frame = 0;

    const measure = () => {
      frame = 0;
      const room = element.scrollHeight - element.clientHeight;
      const progress =
        room > 0 ? Math.min(1, Math.max(0, element.scrollTop / room)) : 0;
      const next = {
        percent: Math.round(progress * 100),
        visible: element.scrollTop >= element.clientHeight * appearAfter,
      };
      setState((current) =>
        current.percent === next.percent && current.visible === next.visible
          ? current
          : next,
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    const sizes = new ResizeObserver(schedule);
    const stop = () => {
      source.removeEventListener("scroll", schedule);
      sizes.disconnect();
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const start = () => {
      stop();
      if (!target && !wide.matches) return;
      source.addEventListener("scroll", schedule, { passive: true });
      sizes.observe(element);
      for (const child of element.children) sizes.observe(child);
      schedule();
    };

    start();
    wide.addEventListener("change", start);
    return () => {
      wide.removeEventListener("change", start);
      stop();
    };
  }, [appearAfter, target]);

  return state;
}
