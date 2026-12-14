"use client";

import { useId } from "react";

import { Field, PlusIcon } from "@/components/atoms";
import { FieldCount, fieldAria } from "@/components/atoms/Field";

import { TagBox } from "./subcomponents";
import { useTagInput } from "./TagInput.hook";
import type { TagInputProps } from "./TagInput.types";

/** Free words, one tag each. Enter or a comma adds, Backspace takes the last one out. */
export function TagInput({
  label,
  hint,
  error,
  value,
  defaultValue,
  onValueChange,
  max,
  accept,
  fullLabel = `${max} at most. Remove one to add another.`,
  repeatedLabel = (tag) => `${tag} is already there`,
  refusedLabel = (tag) => `${tag} does not fit here`,
  addedLabel = (tags) => `${tags.join(", ")} added`,
  removedLabel = (tag) => `${tag} removed`,
  removeLabel = (tag) => `Remove ${tag}`,
  suggestions = [],
  suggestionsLabel = "Suggestions",
  suggestLabel = (tag) => `Add ${tag}`,
  id,
  name,
  className,
  onBlur,
  onKeyDown,
  onChange,
  onPaste,
  ref,
  ...props
}: TagInputProps) {
  const autoId = useId();
  const controlId = id ?? autoId;
  const { inputRef, ...box } = useTagInput({
    value,
    defaultValue,
    onValueChange,
    max,
    accept,
    ref,
  });

  const note = box.full ? fullLabel : hint;
  const taken = new Set(box.tags.map((tag) => tag.toLowerCase()));
  const offered = [
    ...new Map(suggestions.map((tag) => [tag.toLowerCase(), tag])).values(),
  ].filter((tag) => !taken.has(tag.toLowerCase()));
  const canSuggest =
    offered.length > 0 && !box.full && !props.readOnly && !props.disabled;
  const problem =
    error ||
    (box.refusal &&
      { repeated: repeatedLabel, refused: refusedLabel }[box.refusal.reason](
        box.refusal.tag,
      ));

  return (
    <Field
      controlId={controlId}
      label={label}
      hint={note}
      error={problem}
      aside={max && <FieldCount used={box.tags.length} max={max} />}
      after={
        canSuggest && (
          <div className="frog-tag-box__suggestions">
            <span
              id={`${controlId}-suggestions`}
              className="frog-tag-box__suggestions-label"
            >
              {suggestionsLabel}
            </span>
            <div role="group" aria-labelledby={`${controlId}-suggestions`}>
              {offered.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className="frog-tag-box__suggestion"
                  aria-label={suggestLabel(tag)}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => box.pick(tag)}
                >
                  <PlusIcon />
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )
      }
      className={className}
    >
      <TagBox
        ref={inputRef}
        id={controlId}
        {...props}
        {...fieldAria(
          controlId,
          { hint: problem || note, error: problem },
          props,
        )}
        tags={box.tags.map((tag) => ({ value: tag, label: tag }))}
        called={box.refusal?.twin}
        onRemove={box.remove}
        removeLabel={removeLabel}
        placeholder={box.tags.length > 0 ? undefined : props.placeholder}
        value={box.draft}
        required={props.required && box.tags.length === 0}
        onChange={(event) => {
          onChange?.(event);
          box.type(event.target.value);
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (!props.readOnly) box.onKeyDown(event);
        }}
        onPaste={(event) => {
          onPaste?.(event);
          if (!props.readOnly && !props.disabled) box.onPaste(event);
        }}
        onBlur={(event) => {
          onBlur?.(event);
          box.leave();
        }}
      />
      <span role="status" className="frog-sr-only">
        {box.change.added && addedLabel(box.change.added)}
        {box.change.removed && removedLabel(box.change.removed)}
        {box.change.added && box.full && <>. {fullLabel}</>}
      </span>
      {name &&
        box.tags.map((tag) => (
          <input
            key={tag}
            type="hidden"
            name={name}
            value={tag}
            disabled={props.disabled}
          />
        ))}
    </Field>
  );
}
