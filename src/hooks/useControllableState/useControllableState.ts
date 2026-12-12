"use client";

import { useCallback, useState } from "react";

import type { ControllableStateOptions } from "./useControllableState.types";

/** State that the parent may own (`value`) or leave to the component (`defaultValue`). */
export function useControllableState<TValue>({
  value,
  defaultValue,
  onChange,
}: ControllableStateOptions<TValue>) {
  const [internal, setInternal] = useState(defaultValue);
  const controlled = value !== undefined;
  const current = controlled ? value : internal;

  const setValue = useCallback(
    (next: TValue) => {
      if (!controlled) setInternal(next);
      if (!Object.is(next, current)) onChange?.(next);
    },
    [controlled, current, onChange],
  );

  /** Back to the start, unless the parent owns the value. */
  const reset = () => {
    if (!controlled) setValue(defaultValue);
  };

  return [current, setValue, reset] as const;
}
