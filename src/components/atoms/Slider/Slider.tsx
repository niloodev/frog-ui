"use client";

import { useId } from "react";
import type { CSSProperties } from "react";

import { Field, fieldAria } from "@/components/atoms/Field";

import { useSlider } from "./Slider.hook";
import type { SliderProps } from "./Slider.types";

/** Picks a number by feel. Not for when the exact number matters. */
export function Slider({
  label,
  hint,
  error,
  value,
  defaultValue,
  onValueChange,
  min,
  max,
  showValue,
  id,
  className,
  style,
  onChange,
  ...props
}: SliderProps) {
  const autoId = useId();
  const controlId = id ?? autoId;
  const slider = useSlider({
    value,
    defaultValue,
    onValueChange,
    min,
    max,
    showValue,
  });

  return (
    <Field
      controlId={controlId}
      label={label}
      hint={hint}
      error={error}
      aside={slider.text}
      className={className}
    >
      <input
        id={controlId}
        type="range"
        className="frog-slider"
        style={
          { "--frog-slider": slider.percent / 100, ...style } as CSSProperties
        }
        aria-valuetext={slider.text}
        {...props}
        {...fieldAria(controlId, { hint, error }, props)}
        min={slider.min}
        max={slider.max}
        value={slider.current}
        onChange={(event) => {
          onChange?.(event);
          slider.setCurrent(event.target.valueAsNumber);
        }}
      />
    </Field>
  );
}
