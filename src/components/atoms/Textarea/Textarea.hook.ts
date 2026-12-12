"use client";

import { useImperativeHandle, useRef, useState } from "react";

import { useFormReset } from "@/hooks";

import type { TextareaProps } from "./Textarea.types";

export function useTextarea({
  value,
  defaultValue = "",
  ref,
}: Pick<TextareaProps, "value" | "defaultValue" | "ref">) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  useImperativeHandle(ref, () => textareaRef.current!);
  const [typed, setTyped] = useState(defaultValue);
  useFormReset(textareaRef, () => setTyped(defaultValue));

  return { textareaRef, used: String(value ?? typed).length, setTyped };
}
