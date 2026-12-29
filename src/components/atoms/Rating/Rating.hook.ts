"use client";

import { useEffect, useId, useImperativeHandle, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";

import { useControllableState, useFormReset } from "@/hooks";

import type { RatingProps } from "./Rating.types";

type RatingHookProps = Pick<
  RatingProps,
  | "value"
  | "defaultValue"
  | "onValueChange"
  | "max"
  | "step"
  | "name"
  | "ref"
  | "clearable"
  | "readOnly"
  | "disabled"
>;

export function useRating({
  value,
  defaultValue = 0,
  onValueChange,
  max = 5,
  step = 1,
  name,
  ref,
  clearable = false,
  readOnly = false,
  disabled = false,
}: RatingHookProps) {
  const id = useId();
  const [current, setCurrent, resetValue] = useControllableState({
    value,
    defaultValue,
    onChange: onValueChange,
  });

  const elementRef = useRef<HTMLElement>(null);
  useImperativeHandle(ref, () => elementRef.current!);

  const [under, setPointed] = useState<number>();
  const pointed = readOnly || disabled ? undefined : under;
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
    setPointed(undefined);
    setCurrent(0);
  };

  const clears = clearable && pointed === current;
  const shown = clears ? 0 : (pointed ?? current);
  const stars = Array.from({ length: max }, (_, index) => ({
    score: index + 1,
    fill: Math.min(1, Math.max(0, shown - index)),
    scores: step === 0.5 ? [index + 0.5, index + 1] : [index + 1],
  }));

  return {
    elementRef,
    stars,
    resets,
    current,
    shown,
    /** The pointer is on the chosen score, and a press would clear it. */
    clears,
    max,
    first: step,
    groupName: name ?? id,
    select: (score: number) => {
      focusesFirst.current = false;
      setPointed(undefined);
      setCurrent(score);
    },
    /** Shows the score under the pointer, until a press or until it leaves. */
    point: (event: PointerEvent, score: number) => {
      const isOff = elementRef.current?.matches(":disabled");
      if (event.pointerType !== "touch" && !isOff) setPointed(score);
    },
    stopPointing: () => setPointed(undefined),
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
    hintId: `${id}-hint`,
  };
}
