"use client";

import { useImperativeHandle, useRef, useState } from "react";

import { useControllableState, useFormReset } from "@/hooks";

import type { NumberInputProps } from "./NumberInput.types";
import { stepFrom, toNumber } from "./NumberInput.utils";

export function useNumberInput({
  value,
  defaultValue = null,
  onValueChange,
  min = -Infinity,
  max = Infinity,
  step = 1,
  ref,
}: Pick<
  NumberInputProps,
  "value" | "defaultValue" | "onValueChange" | "min" | "max" | "step" | "ref"
>) {
  const inputRef = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inputRef.current!);

  const [current, setCurrent, resetCurrent] = useControllableState<
    number | null
  >({
    value,
    defaultValue,
    onChange: onValueChange,
  });
  const [draft, setDraft] = useState(String(current ?? ""));
  const text = toNumber(draft) === current ? draft : String(current ?? "");

  const commit = (next: number | null) => {
    setDraft(String(next ?? ""));
    setCurrent(next);
  };
  useFormReset(inputRef, () => {
    setDraft(String((value === undefined ? defaultValue : value) ?? ""));
    resetCurrent();
  });

  return {
    inputRef,
    text,
    atMin: current !== null && current <= min,
    atMax: current !== null && current >= max,
    type: (typed: string) => {
      setDraft(typed);
      setCurrent(toNumber(typed));
    },
    settle: () =>
      commit(current === null ? null : Math.min(max, Math.max(min, current))),
    move: (direction: 1 | -1) =>
      commit(
        current === null
          ? Math.min(max, Math.max(min, 0))
          : stepFrom(current, direction, { step, min, max }),
      ),
  };
}
