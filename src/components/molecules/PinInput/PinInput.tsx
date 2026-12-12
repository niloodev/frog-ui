"use client";

import { useId } from "react";

import { Field } from "@/components/atoms";
import { cx } from "@/tools";

import { usePinInput } from "./PinInput.hook";
import type { PinInputProps } from "./PinInput.types";

/** A short code, one box per character. Underneath it is a single field, so pasting and phone codes just work. */
export function PinInput({
  label,
  hint,
  error,
  value,
  defaultValue,
  onValueChange,
  onComplete,
  length,
  characters = "digits",
  masked = false,
  block = false,
  id,
  className,
  onChange,
  onSelect,
  onPaste,
  ref,
  ...props
}: PinInputProps) {
  const autoId = useId();
  const controlId = id ?? autoId;
  const { inputRef, ...pin } = usePinInput({
    value,
    defaultValue,
    onValueChange,
    onComplete,
    length,
    characters,
    ref,
  });

  return (
    <Field
      controlId={controlId}
      label={label}
      hint={hint}
      error={error}
      className={className}
    >
      <div
        data-selected={pin.selected || undefined}
        className={cx(
          "frog-pin",
          `frog-pin--${characters}`,
          block && "frog-pin--block",
        )}
      >
        <input
          ref={inputRef}
          id={controlId}
          type={masked ? "password" : "text"}
          inputMode={characters === "digits" ? "numeric" : "text"}
          autoComplete="one-time-code"
          autoCapitalize="characters"
          spellCheck={false}
          {...props}
          aria-invalid={error ? true : props["aria-invalid"]}
          aria-describedby={
            cx(
              props["aria-describedby"],
              Boolean(error || hint) && `${controlId}-message`,
            ) || undefined
          }
          className="frog-pin__input"
          value={pin.code}
          onChange={(event) => {
            onChange?.(event);
            pin.type(event.target.value);
          }}
          onSelect={(event) => {
            onSelect?.(event);
            pin.onSelect();
          }}
          onPaste={(event) => {
            onPaste?.(event);
            pin.onPaste(event);
          }}
        />
        {Array.from({ length: pin.length }, (_, index) => (
          <span
            key={index}
            aria-hidden="true"
            className="frog-pin__box"
            data-next={
              index === Math.min(pin.code.length, pin.length - 1) || undefined
            }
            data-filled={index < pin.code.length || undefined}
          >
            {pin.code[index] && (masked ? "*" : pin.code[index])}
          </span>
        ))}
      </div>
    </Field>
  );
}
