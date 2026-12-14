"use client";

import { useEffect, useId, useImperativeHandle, useRef, useState } from "react";
import type { KeyboardEvent } from "react";

import { useControllableState, useFormReset } from "@/hooks";

import type { RatingProps } from "./Rating.types";

type RatingHookProps = Pick<
  RatingProps,
  | "value"
  | "defaultValue"
  | "onValueChange"
  | "max"
  | "name"
  | "ref"
  | "clearable"
>;

export function useRating({
  value,
  defaultValue = 0,
  onValueChange,
  max = 5,
  name,
  ref,
  clearable = false,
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

  const focusesFirst = useRef(false);
  useEffect(() => {
    if (!focusesFirst.current) return;
    focusesFirst.current = false;
    if (current === 0) {
      elementRef.current
        ?.querySelector<HTMLInputElement>(".frog-rating__input")
        ?.focus();
    }
  }, [current]);

  const clear = () => {
    focusesFirst.current = true;
    setCurrent(0);
  };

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
    select: (score: number) => {
      focusesFirst.current = false;
      setCurrent(score);
    },
    /** A press on the score already chosen takes it back to zero, when clearable. */
    pressAgain: (isChosen: boolean) => {
      if (clearable && isChosen) clear();
    },
    /** Delete and Backspace clear; Space clears the chosen score, as some engines send no click for it. Enter still sends the form. */
    clearByKey: (event: KeyboardEvent<HTMLInputElement>, isChosen: boolean) => {
      if (!clearable) return;
      const erases = event.key === "Delete" || event.key === "Backspace";
      if (!erases && !(event.key === " " && isChosen)) return;
      event.preventDefault();
      clear();
    },
    statusId: `${id}-status`,
  };
}
