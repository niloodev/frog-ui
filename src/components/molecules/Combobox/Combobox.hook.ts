"use client";

import { useImperativeHandle, useLayoutEffect, useRef, useState } from "react";

import { useControllableState, useFormReset, useLateBlur } from "@/hooks";

import type { ComboboxProps } from "./Combobox.types";
import { useOptionList } from "./subcomponents";

export function useCombobox({
  options,
  filter,
  value,
  defaultValue = "",
  onValueChange,
  inline,
  locked,
  ref,
}: Pick<
  ComboboxProps,
  | "inline"
  | "options"
  | "filter"
  | "value"
  | "defaultValue"
  | "onValueChange"
  | "ref"
> & { locked?: boolean }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const anchorRef = useRef<HTMLElement>(null);
  useImperativeHandle(ref, () => inputRef.current!);
  useLayoutEffect(() => {
    anchorRef.current =
      inputRef.current?.closest<HTMLElement>(".frog-input") ?? null;
  });

  const [chosen, setChosen, resetValue] = useControllableState({
    value,
    defaultValue,
    onChange: onValueChange,
  });
  const [typed, setTyped] = useState<string>();

  const forget = useLateBlur(() => setTyped(undefined));
  const picker = useOptionList({
    options,
    filter,
    query: typed ?? "",
    chosen: chosen ? [chosen] : [],
    anchorRef,
    onPick: (option) => {
      setChosen(option.value);
      picker.close();
    },
    onClose: forget,
    inline,
    locked,
  });
  const label = picker.all.find((option) => option.value === chosen)?.label;

  const clear = () => {
    setChosen("");
    picker.close();
    inputRef.current?.focus();
  };
  useFormReset(inputRef, () => {
    resetValue();
    picker.close();
  });

  return {
    ...picker,
    inputRef,
    chosen,
    text: typed ?? label ?? "",
    type: (text: string) => {
      setTyped(text);
      picker.search(text);
      if (!text) setChosen("");
    },
    clear,
  };
}
