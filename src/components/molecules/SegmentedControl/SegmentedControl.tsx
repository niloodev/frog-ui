"use client";

import { useId, useImperativeHandle, useRef, useState } from "react";

import { Tooltip } from "@/components/molecules/Tooltip";
import { useControllableState, useFormReset } from "@/hooks";
import { cx } from "@/tools";

import type { SegmentedControlProps } from "./SegmentedControl.types";

/** Switches between two to five views of the same thing. */
export function SegmentedControl<TValue extends string = string>({
  label,
  items,
  value,
  defaultValue,
  onValueChange,
  size = "md",
  variant = "well",
  fill = "soft",
  block = false,
  name,
  className,
  ref,
  ...props
}: SegmentedControlProps<TValue>) {
  const autoName = useId();
  const initial = defaultValue ?? (items[0]?.value as TValue);
  const [current, setCurrent, resetValue] = useControllableState({
    value,
    defaultValue: initial,
    onChange: onValueChange,
  });

  const elementRef = useRef<HTMLFieldSetElement>(null);
  useImperativeHandle(ref, () => elementRef.current!);

  const [resets, setResets] = useState(0);
  useFormReset(elementRef, () => {
    resetValue();
    setResets((count) => count + 1);
  });

  return (
    <fieldset
      ref={elementRef}
      role="radiogroup"
      aria-label={label}
      className={cx(
        "frog-segmented",
        `frog-segmented--${size}`,
        `frog-segmented--${variant}`,
        `frog-segmented--${fill}`,
        block && "frog-segmented--block",
        className,
      )}
      {...props}
    >
      {items.map((item) => {
        const option = (
          <label
            key={`${item.value}-${resets}`}
            className="frog-segmented__item"
          >
            <input
              type="radio"
              className="frog-segmented__input"
              name={name ?? autoName}
              value={item.value}
              checked={item.value === current}
              disabled={item.disabled}
              onChange={() => setCurrent(item.value)}
            />
            {item.icon && (
              <span className="frog-segmented__icon" aria-hidden="true">
                {item.icon}
              </span>
            )}
            <span className={item.iconOnly ? "frog-sr-only" : undefined}>
              {item.label}
            </span>
          </label>
        );
        return item.iconOnly ? (
          <Tooltip key={`${item.value}-${resets}`} content={item.label}>
            {option}
          </Tooltip>
        ) : (
          option
        );
      })}
    </fieldset>
  );
}
