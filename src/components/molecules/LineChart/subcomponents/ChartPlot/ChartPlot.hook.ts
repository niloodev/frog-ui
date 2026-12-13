"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";

/** Which category is being read, with the pointer or the arrow keys. */
export function useChartPlot(count: number, isFlat: boolean) {
  const [place, setPlace] = useState<number>();
  const [isSpoken, setIsSpoken] = useState(false);
  const active = place === undefined || place >= count ? undefined : place;
  const fieldRef = useRef<HTMLDivElement>(null);
  const [byTouch, setByTouch] = useState(false);

  useEffect(() => {
    if (!byTouch) return;
    const away = (event: Event) => {
      if (!fieldRef.current?.contains(event.target as Node)) {
        setByTouch(false);
        setPlace(undefined);
      }
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [byTouch]);

  const point = (event: PointerEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const share = isFlat
      ? (event.clientY - box.top) / box.height
      : (event.clientX - box.left) / box.width;
    setIsSpoken(false);
    setPlace(Math.min(count - 1, Math.max(0, Math.floor(share * count))));
  };

  return {
    fieldRef,
    active,
    isSpoken,
    plotProps: {
      onPointerDown: (event: PointerEvent<HTMLElement>) => {
        setByTouch(event.pointerType !== "mouse");
        point(event);
      },
      onPointerMove: point,
      onPointerLeave: () => {
        if (!byTouch) setPlace(undefined);
      },
      onBlur: () => {
        if (!byTouch) setPlace(undefined);
      },
      onKeyDown: (event: KeyboardEvent) => {
        const last = count - 1;
        const next: Record<string, number | undefined> = {
          ArrowRight: Math.min(last, (active ?? -1) + 1),
          ArrowDown: Math.min(last, (active ?? -1) + 1),
          ArrowLeft: Math.max(0, (active ?? count) - 1),
          ArrowUp: Math.max(0, (active ?? count) - 1),
          Home: 0,
          End: last,
        };
        if (event.key === "Escape" && active !== undefined) {
          event.preventDefault();
          setPlace(undefined);
          return;
        }
        const move = next[event.key];
        if (move === undefined) return;
        event.preventDefault();
        setIsSpoken(true);
        setPlace(move);
      },
    },
  };
}
