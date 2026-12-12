"use client";

import { useId, useImperativeHandle, useRef, useState } from "react";

import { useControllableState, useFormReset } from "@/hooks";

import type { RadioGroupProps } from "./RadioGroup.types";

export function useRadioGroup({
  value,
  defaultValue = "",
  onValueChange,
  name,
  ref,
}: Pick<
  RadioGroupProps,
  "value" | "defaultValue" | "onValueChange" | "name" | "ref"
>) {
  const id = useId();
  const groupRef = useRef<HTMLFieldSetElement>(null);
  useImperativeHandle(ref, () => groupRef.current!);

  const [current, setCurrent, resetValue] = useControllableState({
    value,
    defaultValue,
    onChange: onValueChange,
  });
  const [resets, setResets] = useState(0);
  useFormReset(groupRef, () => {
    resetValue();
    setResets((count) => count + 1);
  });

  return { id, groupRef, current, setCurrent, resets, groupName: name ?? id };
}
