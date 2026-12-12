"use client";

import { useImperativeHandle, useState } from "react";

import { useInView } from "@/hooks";

import type { RevealProps, RevealState } from "./Reveal.types";

export function useReveal({
  shown,
  repeat = false,
  ref,
}: Pick<RevealProps, "shown" | "repeat" | "ref">) {
  const [elementRef, inView] = useInView<HTMLElement>({
    once: !repeat,
    threshold: 0,
    rootMargin: "0px",
    disabled: shown !== undefined,
  });
  useImperativeHandle(ref, () => elementRef.current!);

  const visible = shown ?? inView;
  const [wasShown, setWasShown] = useState(visible);
  if (visible && !wasShown) setWasShown(true);

  const state: RevealState = visible
    ? "shown"
    : wasShown
      ? "leaving"
      : "hidden";

  return { elementRef, state };
}
