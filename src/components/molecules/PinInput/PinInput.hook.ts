"use client";

import { useImperativeHandle, useRef, useState } from "react";
import type { ClipboardEvent } from "react";

import { useControllableState, useFormReset } from "@/hooks";

import type { PinInputProps } from "./PinInput.types";

const NOT_ALLOWED = { digits: /\D/g, letters: /[^a-z0-9]/gi };

export function usePinInput({
  value,
  defaultValue = "",
  onValueChange,
  onComplete,
  length = 6,
  characters = "digits",
  ref,
}: Pick<
  PinInputProps,
  | "value"
  | "defaultValue"
  | "onValueChange"
  | "onComplete"
  | "length"
  | "characters"
  | "ref"
>) {
  const inputRef = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inputRef.current!);
  const [code, setCode, resetValue] = useControllableState({
    value,
    defaultValue,
    onChange: onValueChange,
  });
  const [selected, setSelected] = useState(false);
  useFormReset(inputRef, () => resetValue());

  const clean = (text: string) =>
    text.replace(NOT_ALLOWED[characters], "").toUpperCase().slice(0, length);

  const type = (text: string) => {
    const next = clean(text);
    setCode(next);
    if (next.length === length && next !== code) onComplete?.(next);
  };

  const onSelect = () => {
    const input = inputRef.current;
    if (!input) return;
    const { selectionStart: from, selectionEnd: to, value: text } = input;
    const some = from !== to;
    setSelected(some);
    if (some && (from !== 0 || to !== text.length)) input.select();
    if (!some && to !== text.length) {
      input.setSelectionRange(text.length, text.length);
    }
  };

  return {
    inputRef,
    code,
    length,
    selected,
    type,
    onSelect,
    onPaste: (event: ClipboardEvent<HTMLInputElement>) => {
      const pasted = clean(event.clipboardData.getData("text"));
      if (pasted.length === length) inputRef.current?.select();
    },
  };
}
