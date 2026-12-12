"use client";

import { useImperativeHandle, useRef } from "react";

import { useControllableState } from "@/hooks";

import type { SearchFieldProps } from "./SearchField.types";

export function useSearchField({
  value,
  defaultValue = "",
  onValueChange,
  ref,
}: Pick<SearchFieldProps, "value" | "defaultValue" | "onValueChange" | "ref">) {
  const inputRef = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inputRef.current!);
  const [query, setQuery] = useControllableState({
    value,
    defaultValue,
    onChange: onValueChange,
  });

  const clear = () => {
    setQuery("");
    inputRef.current?.focus();
  };

  return { inputRef, query, setQuery, clear };
}
