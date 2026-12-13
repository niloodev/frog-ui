"use client";

import { useEffect, useRef } from "react";

import type { TerminalProps } from "./Terminal.types";

type TerminalHookProps = Pick<TerminalProps, "lines">;

const CONTROLS = "a, button, input, select, textarea";

export function useTerminal({ lines }: TerminalHookProps) {
  const screenRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const screen = screenRef.current;
    if (screen) screen.scrollTop = screen.scrollHeight;
  }, [lines]);

  const focusInput = (clicked: Element) => {
    const busy = clicked.closest(CONTROLS) || window.getSelection()?.toString();
    if (!busy) inputRef.current?.focus();
  };

  return { screenRef, inputRef, focusInput };
}
