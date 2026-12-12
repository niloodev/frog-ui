"use client";

import {
  ChevronsUpDownIcon,
  IconButton,
  Input,
  XIcon,
} from "@/components/atoms";
import { cx } from "@/tools";

import { useCombobox } from "./Combobox.hook";
import type { ComboboxProps } from "./Combobox.types";
import { OptionList } from "./subcomponents";

/** One choice from a long list, found by typing. For a short one, use Select. */
export function Combobox({
  options,
  filter,
  emptyLabel = "Nothing found",
  value,
  defaultValue,
  onValueChange,
  inline,
  clearLabel = "Clear",
  name,
  className,
  onKeyDown,
  onBlur,
  onClick,
  ref,
  ...props
}: ComboboxProps) {
  const locked = props.disabled || props.readOnly;
  const { inputRef, popupRef, ...box } = useCombobox({
    options,
    filter,
    value,
    defaultValue,
    onValueChange,
    inline,
    locked,
    ref,
  });

  return (
    <div className={cx("frog-combobox", className)}>
      <Input
        ref={inputRef}
        {...props}
        {...box.field}
        value={box.text}
        onValueChange={box.type}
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
        suffix={
          <>
            {box.chosen && !locked && (
              <IconButton
                label={clearLabel}
                icon={<XIcon />}
                size="sm"
                tabIndex={-1}
                onClick={box.clear}
              />
            )}
            <ChevronsUpDownIcon size="1.1em" />
          </>
        }
      />
      {name && (
        <input
          type="hidden"
          name={name}
          value={box.chosen}
          disabled={props.disabled}
        />
      )}
      <OptionList
        list={box.list}
        popupRef={popupRef}
        label={
          typeof props.label === "string" ? props.label : props["aria-label"]
        }
        emptyLabel={emptyLabel}
      />
    </div>
  );
}
