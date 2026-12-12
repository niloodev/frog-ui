"use client";

import { useId } from "react";

import { Field, fieldAria } from "@/components/atoms/Field";
import { ChevronsUpDownIcon } from "@/components/atoms/Icon";
import { cx } from "@/tools";

import type { SelectProps } from "./Select.types";

/** One choice from a short list, using the native picker of the browser. */
export function Select({
  label,
  hint,
  error,
  options,
  placeholder,
  icon,
  size = "md",
  id,
  className,
  onChange,
  onValueChange,
  ...props
}: SelectProps) {
  const autoId = useId();
  const controlId = id ?? autoId;
  const controlled = props.value !== undefined;
  const initial =
    placeholder && !controlled && props.defaultValue === undefined
      ? { defaultValue: "" }
      : undefined;

  return (
    <Field
      controlId={controlId}
      label={label}
      hint={hint}
      error={error}
      className={className}
    >
      <div className={cx("frog-select", `frog-select--${size}`)}>
        {icon && (
          <span className="frog-select__icon" aria-hidden="true">
            {icon}
          </span>
        )}
        <select
          id={controlId}
          className="frog-select__control"
          {...initial}
          {...props}
          {...fieldAria(controlId, { hint, error }, props)}
          onChange={(event) => {
            onChange?.(event);
            onValueChange?.(event.target.value);
          }}
        >
          {placeholder && (
            <option value="" disabled hidden>
              {placeholder}
            </option>
          )}
          {options.map((option) => {
            const item =
              typeof option === "string"
                ? { value: option, label: option }
                : option;
            return (
              <option key={item.value} {...item}>
                {item.label}
              </option>
            );
          })}
        </select>
        <ChevronsUpDownIcon size="1.1em" className="frog-select__caret" />
      </div>
    </Field>
  );
}
