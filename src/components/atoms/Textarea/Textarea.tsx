"use client";

import { useId } from "react";

import { Field, FieldCount, fieldAria } from "@/components/atoms/Field";
import { cx } from "@/tools";

import { useTextarea } from "./Textarea.hook";
import type { TextareaProps } from "./Textarea.types";

/** Many lines of text, with label and message. */
export function Textarea({
  label,
  hint,
  error,
  autoGrow = false,
  showCount = false,
  rows = 4,
  id,
  className,
  onChange,
  onValueChange,
  ref,
  ...props
}: TextareaProps) {
  const autoId = useId();
  const controlId = id ?? autoId;
  const { textareaRef, used, setTyped } = useTextarea({ ...props, ref });

  return (
    <Field
      controlId={controlId}
      label={label}
      hint={hint}
      error={error}
      aside={showCount && <FieldCount used={used} max={props.maxLength} />}
      className={className}
    >
      <textarea
        ref={textareaRef}
        id={controlId}
        rows={rows}
        className={cx("frog-textarea", autoGrow && "frog-textarea--grow")}
        {...props}
        {...fieldAria(controlId, { hint, error }, props)}
        onChange={(event) => {
          onChange?.(event);
          setTyped(event.target.value);
          onValueChange?.(event.target.value);
        }}
      />
    </Field>
  );
}
