"use client";

import { useEffect, useImperativeHandle, useRef, useState } from "react";

import { useInView } from "@/hooks";

import type { CountUpProps } from "./CountUp.types";

type CountUpHookProps = Pick<CountUpProps, "to" | "from" | "duration" | "ref">;

const decimalsOf = (value: number) => String(value).split(".")[1]?.length ?? 0;

export function useCountUp({
  to,
  from = 0,
  duration = 1200,
  ref,
}: CountUpHookProps) {
  const [elementRef, inView] = useInView<HTMLSpanElement>({
    threshold: 0.6,
    rootMargin: "0px",
  });
  useImperativeHandle(ref, () => elementRef.current!);
  const [value, setValue] = useState(from);
  const valueRef = useRef(from);

  useEffect(() => {
    if (!inView) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const first = valueRef.current;
    const scale = 10 ** decimalsOf(to);
    let start: number | undefined;
    let frame = 0;

    const show = (next: number) => {
      valueRef.current = next;
      setValue(next);
    };
    const step = (now: number) => {
      start ??= now;
      const progress = (now - start) / duration;
      if (still || progress >= 1) {
        show(to);
        return;
      }
      const eased = 1 - (1 - progress) ** 3;
      show(Math.round((first + (to - first) * eased) * scale) / scale);
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, to, duration]);

  return { elementRef, value };
}
