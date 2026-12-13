"use client";

import {
  useId,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import {
  useAnchoredPopup,
  useControllableState,
  useFormReset,
  useLateBlur,
} from "@/hooks";

import type { ColorPickerProps } from "./ColorPicker.types";
import { readColor } from "./ColorPicker.utils";

export function useColorPicker({
  value,
  defaultValue = "",
  onValueChange,
  inline,
  ref,
}: Pick<
  ColorPickerProps,
  "value" | "defaultValue" | "onValueChange" | "inline" | "ref"
>) {
  const popupId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const anchorRef = useRef<HTMLElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  useImperativeHandle(ref, () => inputRef.current!);
  useLayoutEffect(() => {
    anchorRef.current =
      inputRef.current?.closest<HTMLElement>(".frog-input") ?? null;
  });

  const [given, setColor, resetValue] = useControllableState({
    value,
    defaultValue,
    onChange: onValueChange,
  });
  const color = readColor(given) ?? "";
  const [draft, setDraft] = useState<string>();
  const [isWrong, setIsWrong] = useState(false);
  const [open, setOpen] = useState(false);
  const { popupProps } = useAnchoredPopup({
    open: open && !inline,
    setOpen,
    triggerRef: buttonRef,
    anchorRef,
    popupRef,
  });

  /** Tells if there was something to settle, so Enter does not send the form yet. */
  const settle = () => {
    if (draft === undefined) return false;
    const isReadable = draft.trim() === "" || readColor(draft) !== undefined;
    setIsWrong(!isReadable);
    if (isReadable) setDraft(undefined);
    return true;
  };
  const check = useLateBlur(() => void settle());
  const clean = () => {
    setDraft(undefined);
    setIsWrong(false);
  };
  useFormReset(inputRef, () => {
    resetValue();
    clean();
  });

  return {
    popupId,
    inputRef,
    popupRef,
    buttonRef,
    color,
    text: draft ?? color,
    isWrong,
    type: (text: string) => {
      setDraft(text);
      setIsWrong(false);
      const next = text.trim() === "" ? "" : readColor(text);
      if (next !== undefined) setColor(next);
    },
    choose: (next: string) => {
      clean();
      setColor(next);
    },
    settle,
    check,
    open,
    setOpen,
    popupProps,
  };
}
