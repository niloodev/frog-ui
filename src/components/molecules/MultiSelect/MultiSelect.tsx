"use client";

import { useId } from "react";

import { ChevronsUpDownIcon, Field } from "@/components/atoms";
import { FieldCount } from "@/components/atoms/Field";
import { OptionList } from "@/components/molecules/Combobox";
import { TagBox } from "@/components/molecules/TagInput";
import { cx } from "@/tools";

import { useMultiSelect } from "./MultiSelect.hook";
import type { MultiSelectProps } from "./MultiSelect.types";

/** Many choices from a list, found by typing. The list stays open until you leave. */
export function MultiSelect({
  label,
  hint,
  error,
  options,
  filter,
  emptyLabel = "Nothing found",
  value,
  defaultValue,
  onValueChange,
  inline,
  max,
  fullLabel = `${max} at most. Remove one to add another.`,
  removeLabel = (name) => `Remove ${name}`,
  id,
  name,
  className,
  onBlur,
  onClick,
  onKeyDown,
  ref,
  ...props
}: MultiSelectProps) {
  const autoId = useId();
  const controlId = id ?? autoId;
  const locked = props.disabled || props.readOnly;
  const { inputRef, boxRef, popupRef, ...box } = useMultiSelect({
    options,
    filter,
    value,
    defaultValue,
    onValueChange,
    inline,
    locked,
    max,
    ref,
  });

  const note = box.full ? fullLabel : hint;

  return (
    <Field
      controlId={controlId}
      label={label}
      hint={note}
      error={error}
      aside={max && <FieldCount used={box.chosen.length} max={max} />}
      className={className}
    >
      <TagBox
        ref={inputRef}
        boxRef={boxRef}
        id={controlId}
        {...props}
        {...box.field}
        aria-invalid={error ? true : props["aria-invalid"]}
        aria-describedby={
          cx(
            props["aria-describedby"],
            Boolean(error || note) && `${controlId}-message`,
          ) || undefined
        }
        tags={box.tags}
        onRemove={box.remove}
        removeLabel={removeLabel}
        placeholder={box.tags.length > 0 ? undefined : props.placeholder}
        value={box.typed}
        required={props.required && box.chosen.length === 0}
        onChange={(event) => {
          props.onChange?.(event);
          box.type(event.target.value);
        }}
        onClick={(event) => {
          onClick?.(event);
          if (!locked) box.show();
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (!locked) box.onKeyDown(event);
        }}
        onBlur={(event) => {
          onBlur?.(event);
          box.close();
        }}
        suffix={<ChevronsUpDownIcon size="1.1em" />}
      />
      {name &&
        box.chosen.map((choice) => (
          <input
            key={choice}
            type="hidden"
            name={name}
            value={choice}
            disabled={props.disabled}
          />
        ))}
      <OptionList
        list={box.list}
        popupRef={popupRef}
        label={typeof label === "string" ? label : props["aria-label"]}
        emptyLabel={emptyLabel}
        multiple
      />
    </Field>
  );
}
