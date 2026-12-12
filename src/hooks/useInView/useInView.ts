"use client";

import { useEffect, useRef, useState } from "react";

export interface InViewOptions {
  /** Stops watching after the first time. */
  once?: boolean;
  /** Share of the element that has to show, from 0 to 1. */
  threshold?: number;
  rootMargin?: string;
  disabled?: boolean;
}

/** Tells whether an element is on the screen. */
export function useInView<TElement extends Element>({
  once = true,
  threshold = 0.1,
  rootMargin = "0px 0px -8% 0px",
  disabled = false,
}: InViewOptions = {}) {
  const ref = useRef<TElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (disabled || !element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        setInView(entry.isIntersecting);
        if (entry.isIntersecting && once) observer.disconnect();
      },
      { threshold, rootMargin },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [once, threshold, rootMargin, disabled]);

  return [ref, inView] as const;
}
