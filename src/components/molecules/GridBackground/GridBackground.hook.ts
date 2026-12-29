"use client";

import { useEffect, useImperativeHandle, useRef } from "react";

import type { GridBackgroundProps } from "./GridBackground.types";

const LIGHT_PACE = 0.12;
const LEAN_PACE = 0.06;
const SETTLED = 0.0005;
const LEANS = 80;

/** Whole pixels, so the lines stay sharp. */
const leanOf = (place: number) =>
  String(Math.round((0.5 - place) * LEANS) / LEANS);

export function useGridBackground({
  interactive,
  drift,
  ref,
}: Pick<GridBackgroundProps, "interactive" | "drift" | "ref">) {
  const gridRef = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => gridRef.current!);

  useEffect(() => {
    const grid = gridRef.current;
    const still = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!grid || still || !(interactive || drift)) return;

    let frame = 0;
    const target = { x: 0.5, y: 0.34 };
    const light = { ...target };
    const lean = { x: 0.5, y: 0.5 };

    const pointer = { x: 0, y: 0 };

    const follow = () => {
      const box = grid.getBoundingClientRect();
      target.x = (pointer.x - box.left) / Math.max(1, box.width);
      target.y = (pointer.y - box.top) / Math.max(1, box.height);
      light.x += (target.x - light.x) * LIGHT_PACE;
      light.y += (target.y - light.y) * LIGHT_PACE;
      lean.x += (target.x - lean.x) * LEAN_PACE;
      lean.y += (target.y - lean.y) * LEAN_PACE;
      if (interactive) {
        grid.style.setProperty("--frog-grid-x", `${light.x * 100}%`);
        grid.style.setProperty("--frog-grid-y", `${light.y * 100}%`);
      }
      if (drift) {
        grid.style.setProperty("--frog-grid-lean-x", leanOf(lean.x));
        grid.style.setProperty("--frog-grid-lean-y", leanOf(lean.y));
      }

      const distance =
        Math.abs(target.x - lean.x) + Math.abs(target.y - lean.y);
      frame = distance > SETTLED ? requestAnimationFrame(follow) : 0;
    };

    const onMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      if (!frame) frame = requestAnimationFrame(follow);
    };

    const stop = () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const watcher = new IntersectionObserver(([entry]) => {
      stop();
      if (entry?.isIntersecting) {
        window.addEventListener("pointermove", onMove, { passive: true });
      }
    });
    watcher.observe(grid);
    return () => {
      watcher.disconnect();
      stop();
    };
  }, [interactive, drift]);

  return gridRef;
}
