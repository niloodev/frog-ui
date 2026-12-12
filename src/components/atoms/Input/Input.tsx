"use client";

import { useId } from "react";

import { Field, fieldAria } from "@/components/atoms/Field";
import { cx } from "@/tools";

import type { InputProps } from "./Input.types";

/** One line of text, with its label and message. */
export function Input({
  label,
  hint,
  error,
  icon,
  suffix,
  size = "md",
  id,
  className,
  onChange,
  onValueChange,
  ...props
}: InputProps) {
  const autoId = useId();
  const controlId = id ?? autoId;

  return (
    <Field
      controlId={controlId}
      label={label}
      hint={hint}
      error={error}
      className={className}
    >
      <div className={cx("frog-input", `frog-input--${size}`)}>
        {icon && (
          <span className="frog-input__icon" aria-hidden="true">
            {icon}
          </span>
        )}
        <input
          id={controlId}
          className="frog-input__control"
          {...props}
          {...fieldAria(controlId, { hint, error }, props)}
          onChange={(event) => {
            onChange?.(event);
            onValueChange?.(event.target.value);
          }}
        />
        {suffix && <span className="frog-input__suffix">{suffix}</span>}
      </div>
    </Field>
  );
}
