"use client";

import { useId } from "react";

import { cx } from "@/tools";

import { useCheckbox } from "./Checkbox.hook";
import type { CheckboxProps } from "./Checkbox.types";

/** Turns one option on or off, to be applied later. For instant effect, use Switch. */
export function Checkbox({
  label,
  description,
  indeterminate,
  className,
  ref,
  onChange,
  onCheckedChange,
  ...props
}: CheckboxProps) {
  const labelId = useId();
  const descriptionId = useId();
  const inputRef = useCheckbox({ indeterminate, ref });

  return (
    <label className={cx("frog-checkbox", className)}>
      <input
        ref={inputRef}
        type="checkbox"
        className="frog-checkbox__input"
        {...props}
        aria-labelledby={
          props["aria-labelledby"] ??
          (label && !props["aria-label"] ? labelId : undefined)
        }
        aria-describedby={
          cx(
            props["aria-describedby"],
            Boolean(description) && descriptionId,
          ) || undefined
        }
        onChange={(event) => {
          onChange?.(event);
          onCheckedChange?.(event.target.checked);
        }}
      />
      {(label || description) && (
        <span className="frog-checkbox__text">
          {label && <span id={labelId}>{label}</span>}
          {description && (
            <span id={descriptionId} className="frog-checkbox__description">
              {description}
            </span>
          )}
        </span>
      )}
    </label>
  );
}
