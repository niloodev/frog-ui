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

import type { DatePickerProps } from "./DatePicker.types";

export function useDatePicker({
  value,
  defaultValue = "",
  onValueChange,
  inline = false,
  min,
  max,
  isDayOff,
  ref,
}: Pick<
  DatePickerProps,
  | "value"
  | "defaultValue"
  | "onValueChange"
  | "inline"
  | "min"
  | "max"
  | "isDayOff"
  | "ref"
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

  const [day, setDay, resetValue] = useControllableState({
    value,
    defaultValue,
    onChange: onValueChange,
  });
  const [open, setOpen] = useState(false);
  const { close, popupProps } = useAnchoredPopup({
    open: open && !inline,
    setOpen,
    triggerRef: buttonRef,
    anchorRef,
    popupRef,
  });
  const [checked, setChecked] = useState(false);
  const check = useLateBlur(() => setChecked(true));
  useFormReset(inputRef, () => {
    resetValue();
    setChecked(false);
  });
  const beyond = Boolean(day && ((min && day < min) || (max && day > max)));
  const problem = beyond ? "range" : day && isDayOff?.(day) ? "off" : undefined;

  return {
    popupId,
    inputRef,
    popupRef,
    buttonRef,
    day,
    setDay: (next: string) => {
      setChecked(false);
      setDay(next);
    },
    problem: checked ? problem : undefined,
    check,
    open,
    setOpen,
    popupProps,
    choose: (next: string) => {
      setDay(next);
      if (!inline) close();
    },
  };
}
