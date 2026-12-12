"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";

import type { TerminalProps } from "./Terminal.types";

type TerminalHookProps = Pick<TerminalProps, "lines" | "onCommand">;

const CONTROLS = "a, button, input, select, textarea";

export function useTerminal({ lines, onCommand }: TerminalHookProps) {
  const screenRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [draft, setDraft] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [position, setPosition] = useState(0);

  useEffect(() => {
    const screen = screenRef.current;
    if (screen) screen.scrollTop = screen.scrollHeight;
  }, [lines]);

  const recall = (next: number) => {
    const index = Math.min(history.length, Math.max(0, next));
    setPosition(index);
    setDraft(history[index] ?? "");
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing) return;
    if (event.key === "ArrowUp") {
      event.preventDefault();
      recall(position - 1);
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      recall(position + 1);
    }
    if (event.key === "Enter" && draft.trim()) {
      const command = draft.trim();
      setHistory([...history, command]);
      setPosition(history.length + 1);
      setDraft("");
      onCommand?.(command);
    }
  };

  const focusInput = (clicked: Element) => {
    const busy = clicked.closest(CONTROLS) || window.getSelection()?.toString();
    if (!busy) inputRef.current?.focus();
  };

  return { screenRef, inputRef, draft, setDraft, onKeyDown, focusInput };
}
