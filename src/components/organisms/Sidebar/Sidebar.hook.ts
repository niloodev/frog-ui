"use client";

import { useEffect, useRef } from "react";

/** Keeps the active place in sight, scrolling only the list and never cutting the first line. */
export function useSidebar(activeId?: string) {
  const placesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const places = placesRef.current;
    const active = places?.querySelector("[aria-current]");
    if (!places || !active) return;
    const box = places.getBoundingClientRect();
    const { top, bottom } = active.getBoundingClientRect();
    if (top >= box.top && bottom <= box.bottom) return;
    const wanted = top - places.clientHeight / 3;
    const first = [...places.querySelectorAll("[data-place]")].find(
      (place) => place.getBoundingClientRect().top >= wanted,
    );
    const edge = parseFloat(getComputedStyle(places).paddingTop) || 0;
    const start = (first ?? active).getBoundingClientRect().top;
    places.scrollTop += start - box.top - edge;
  }, [activeId]);

  return placesRef;
}
