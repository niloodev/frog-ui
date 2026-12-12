"use client";

import { useControllableState } from "@/hooks";

import type { SliderProps } from "./Slider.types";

type SliderHookProps = Pick<
  SliderProps,
  "value" | "defaultValue" | "onValueChange" | "min" | "max" | "showValue"
>;

export function useSlider({
  value,
  defaultValue,
  onValueChange,
  min = 0,
  max = 100,
  showValue = false,
}: SliderHookProps) {
  const [current, setCurrent] = useControllableState({
    value,
    defaultValue: defaultValue ?? min,
    onChange: onValueChange,
  });
  const percent = max > min ? ((current - min) / (max - min)) * 100 : 0;
  const text =
    typeof showValue === "function" ? showValue(current) : String(current);

  return {
    current,
    setCurrent,
    min,
    max,
    percent,
    text: showValue ? text : undefined,
  };
}
