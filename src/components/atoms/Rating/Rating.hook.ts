"use client";

import { useId, useImperativeHandle, useRef, useState } from "react";

import { useControllableState, useFormReset } from "@/hooks";

import type { RatingProps } from "./Rating.types";

type RatingHookProps = Pick<
  RatingProps,
  "value" | "defaultValue" | "onValueChange" | "max" | "name" | "ref"
>;

export function useRating({
  value,
  defaultValue = 0,
  onValueChange,
  max = 5,
  name,
  ref,
}: RatingHookProps) {
  const id = useId();
  const [current, setCurrent, resetValue] = useControllableState({
    value,
    defaultValue,
    onChange: onValueChange,
  });

  const elementRef = useRef<HTMLElement>(null);
  useImperativeHandle(ref, () => elementRef.current!);

  const [resets, setResets] = useState(0);
  useFormReset(elementRef, () => {
    resetValue();
    setResets((count) => count + 1);
  });

  const stars = Array.from({ length: max }, (_, index) => ({
    score: index + 1,
    fill: Math.min(1, Math.max(0, current - index)),
    checked: current === index + 1,
  }));

  return {
    elementRef,
    stars,
    resets,
    current,
    max,
    groupName: name ?? id,
    select: (score: number) => setCurrent(score),
  };
}
