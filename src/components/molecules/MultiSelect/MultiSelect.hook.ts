"use client";

import { useImperativeHandle, useRef, useState } from "react";
import type { KeyboardEvent } from "react";

import { toOption, useOptionList } from "@/components/molecules/Combobox";
import { useControllableState, useFormReset, useLateBlur } from "@/hooks";

import type { MultiSelectProps } from "./MultiSelect.types";

export function useMultiSelect({
  options,
  filter,
  value,
  defaultValue = [],
  onValueChange,
  max = Infinity,
  inline,
  locked,
  ref,
}: Pick<
  MultiSelectProps,
  | "options"
  | "filter"
  | "value"
  | "defaultValue"
  | "onValueChange"
  | "max"
  | "inline"
  | "ref"
> & { locked?: boolean }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => inputRef.current!);

  const [chosen, setChosen, resetValue] = useControllableState<
    readonly string[]
  >({
    value,
    defaultValue,
    onChange: (next) => onValueChange?.([...next]),
  });
  const [typed, setTyped] = useState("");

  const full = chosen.length >= max;
  const remove = (gone: string) => {
    setChosen(chosen.filter((other) => other !== gone));
    inputRef.current?.focus();
  };
  const forget = useLateBlur(() => setTyped(""));
  const picker = useOptionList({
    options: options.map(toOption).map((option) => ({
      ...option,
      disabled: option.disabled || (full && !chosen.includes(option.value)),
    })),
    filter,
    query: typed,
    chosen,
    anchorRef: boxRef,
    onPick: (option) => {
      setTyped("");
      if (chosen.includes(option.value)) remove(option.value);
      else if (!full) setChosen([...chosen, option.value]);
    },
    onClose: forget,
    inline,
    locked,
  });
  useFormReset(inputRef, () => {
    resetValue();
    picker.close();
  });

  return {
    ...picker,
    inputRef,
    boxRef,
    chosen,
    full,
    tags: chosen.map((value) => ({
      value,
      label:
        picker.all.find((option) => option.value === value)?.label ?? value,
    })),
    typed,
    type: (text: string) => {
      setTyped(text);
      picker.search(text);
    },
    remove,
    onKeyDown: (event: KeyboardEvent) => {
      if (event.key === "Backspace" && !typed && chosen.length > 0) {
        remove(chosen.at(-1)!);
      }
      picker.onKeyDown(event);
    },
  };
}
