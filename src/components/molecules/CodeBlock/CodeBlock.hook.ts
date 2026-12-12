"use client";

import { useRef } from "react";

import { useClipboard } from "@/hooks";

export function useCodeBlock(code: string) {
  const codeRef = useRef<HTMLElement>(null);
  const { status, copy } = useClipboard();

  const copyOrSelect = async () => {
    const copied = await copy(code);
    if (!copied && codeRef.current) {
      window.getSelection()?.selectAllChildren(codeRef.current);
    }
  };

  return { codeRef, status, copy: copyOrSelect };
}
