"use client";

import { useImperativeHandle, useRef } from "react";

import { useClipboard, useLateBlur } from "@/hooks";

import type { CopyFieldProps } from "./CopyField.types";

export function useCopyField({
  value,
  ref,
}: Pick<CopyFieldProps, "value" | "ref">) {
  const inputRef = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inputRef.current!);
  const { status, copy, forget } = useClipboard();
  const leave = useLateBlur(() => status === "failed" && forget());

  return {
    inputRef,
    status,
    leave,
    selectAll: () => inputRef.current?.select(),
    copy: async () => {
      const copied = await copy(value);
      if (copied) return;
      inputRef.current?.focus();
      inputRef.current?.select();
    },
  };
}
