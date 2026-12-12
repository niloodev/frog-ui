"use client";

import { IconButton, Input, MinusIcon, PlusIcon } from "@/components/atoms";
import { cx } from "@/tools";

import { useNumberInput } from "./NumberInput.hook";
import type { NumberInputProps } from "./NumberInput.types";

/** An exact number, typed or stepped. To pick one by feel, use Slider. */
export function NumberInput({
  value,
  defaultValue,
  onValueChange,
  min,
  max,
  step,
  unit,
  increaseLabel = "Increase",
  decreaseLabel = "Decrease",
  className,
  onBlur,
  ref,
  ...props
}: NumberInputProps) {
  const { inputRef, ...number } = useNumberInput({
    value,
    defaultValue,
    onValueChange,
    min,
    max,
    step,
    ref,
  });
  const locked = props.disabled || props.readOnly;

  return (
    <Input
      ref={inputRef}
      type="number"
      inputMode="decimal"
      {...props}
      min={min}
      max={max}
      step={step ?? "any"}
      className={cx("frog-number-input", className)}
      value={number.text}
      onValueChange={number.type}
      onKeyDown={(event) => {
        props.onKeyDown?.(event);
        const up = event.key === "ArrowUp";
        if (locked || !(up || event.key === "ArrowDown")) return;
        event.preventDefault();
        number.move(up ? 1 : -1);
      }}
      onBlur={(event) => {
        onBlur?.(event);
        number.settle();
      }}
      suffix={
        <>
          {unit && <span className="frog-number-input__unit">{unit}</span>}
          <span className="frog-number-input__steps">
            <IconButton
              label={decreaseLabel}
              icon={<MinusIcon />}
              size="sm"
              variant="outline"
              tabIndex={-1}
              disabled={locked || number.atMin}
              onClick={() => number.move(-1)}
            />
            <IconButton
              label={increaseLabel}
              icon={<PlusIcon />}
              size="sm"
              variant="outline"
              tabIndex={-1}
              disabled={locked || number.atMax}
              onClick={() => number.move(1)}
            />
          </span>
        </>
      }
    />
  );
}
