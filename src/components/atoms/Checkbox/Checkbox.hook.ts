"use client";

import { useEffect, useImperativeHandle, useRef } from "react";

import type { CheckboxProps } from "./Checkbox.types";

export function useCheckbox({
  indeterminate = false,
  ref,
}: Pick<CheckboxProps, "indeterminate" | "ref">) {
  const inputRef = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inputRef.current!);

  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate;
  });

  return inputRef;
}
