"use client";

import { cx } from "@/tools";

import { useRadioGroup } from "./RadioGroup.hook";
import type { RadioGroupProps } from "./RadioGroup.types";

/** One choice out of a few, all of them in sight. With more than six, use Select. */
export function RadioGroup({
  label,
  hint,
  error,
  options,
  value,
  defaultValue,
  onValueChange,
  name,
  required,
  disabled,
  variant = "list",
  inline = false,
  className,
  ref,
  ...props
}: RadioGroupProps) {
  const { id, groupRef, current, setCurrent, resets, groupName } =
    useRadioGroup({ value, defaultValue, onValueChange, name, ref });
  const message = error || hint;

  return (
    <fieldset
      ref={groupRef}
      role="radiogroup"
      disabled={disabled}
      aria-required={required}
      aria-invalid={error ? true : undefined}
      {...props}
      aria-labelledby={`${id}-label`}
      aria-describedby={
        cx(props["aria-describedby"], Boolean(message) && `${id}-message`) ||
        undefined
      }
      className={cx(
        "frog-radio-group",
        `frog-radio-group--${variant}`,
        inline && "frog-radio-group--inline",
        className,
      )}
    >
      <legend id={`${id}-label`} className="frog-radio-group__label">
        {label}
      </legend>
      <div key={resets} className="frog-radio-group__options">
        {options.map((option, index) => (
          <label key={option.value} className="frog-radio">
            <input
              type="radio"
              className="frog-radio__input"
              name={groupName}
              value={option.value}
              required={required}
              checked={option.value === current}
              disabled={option.disabled}
              aria-describedby={
                option.description ? `${id}-${index}` : undefined
              }
              onChange={() => setCurrent(option.value)}
            />
            <span className="frog-radio__text">
              {option.label}
              {option.description && (
                <span id={`${id}-${index}`} className="frog-radio__description">
                  {option.description}
                </span>
              )}
            </span>
          </label>
        ))}
      </div>
      {message && (
        <p
          id={`${id}-message`}
          role={error ? "alert" : undefined}
          className={cx(
            "frog-field__message",
            Boolean(error) && "frog-field__message--error",
          )}
        >
          {message}
        </p>
      )}
    </fieldset>
  );
}
