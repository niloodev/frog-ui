"use client";

import {
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type { ChangeEvent, FocusEvent, KeyboardEvent, Ref } from "react";

import { useControllableState, useFormReset } from "@/hooks";

import type { TerminalPromptProps } from "./TerminalPrompt.types";

type TerminalPromptHookProps = Pick<
  TerminalPromptProps,
  "value" | "defaultValue" | "onValueChange" | "onCommand"
> & { ref: Ref<HTMLInputElement> | undefined };

type Cut = "start" | "end" | "both" | undefined;

/** Commands kept for the arrow keys. */
const REMEMBERED = 200;

/** Which sides of a field have text out of sight. */
function cutOf(field: HTMLInputElement): Cut {
  const hidden = field.scrollWidth - field.clientWidth;
  if (hidden <= 1) return undefined;
  const isStart = field.scrollLeft > 1;
  const isEnd = field.scrollLeft < hidden - 1;
  if (isStart && isEnd) return "both";
  return isStart ? "start" : isEnd ? "end" : undefined;
}

export function useTerminalPrompt({
  value,
  defaultValue = "",
  onValueChange,
  onCommand,
  ref,
}: TerminalPromptHookProps) {
  const [draft, setDraft, resetDraft] = useControllableState({
    value,
    defaultValue,
    onChange: onValueChange,
  });
  const [history, setHistory] = useState<string[]>([]);
  const [position, setPosition] = useState(0);
  const [cut, setCut] = useState<Cut>();
  const unsent = useRef("");
  const fieldRef = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => fieldRef.current!, []);

  const measure = (field: HTMLInputElement) => setCut(cutOf(field));

  useLayoutEffect(() => {
    if (fieldRef.current) setCut(cutOf(fieldRef.current));
  }, [draft]);

  useFormReset(fieldRef, () => {
    resetDraft();
    unsent.current = "";
    setPosition(history.length);
  });

  useEffect(() => {
    const field = fieldRef.current;
    if (!field) return;
    setCut(cutOf(field));
    const sizes = new ResizeObserver(() => setCut(cutOf(field)));
    sizes.observe(field);
    return () => sizes.disconnect();
  }, []);

  /** Up and down walk the commands sent; past the last one, the line being typed comes back. */
  const recall = (next: number) => {
    const index = Math.min(history.length, Math.max(0, next));
    if (index === position) return;
    if (position === history.length) unsent.current = draft;
    setPosition(index);
    setDraft(index === history.length ? unsent.current : history[index]!);
  };

  /** Enter sends, and never sends a form. */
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
    if (event.key === "Enter") {
      event.preventDefault();
      const command = draft.trim();
      if (!command) return;
      const kept = [...history, command].slice(-REMEMBERED);
      setHistory(kept);
      setPosition(kept.length);
      unsent.current = "";
      setDraft("");
      onCommand(command);
    }
  };

  return {
    cut,
    inputProps: {
      ref: fieldRef,
      value: draft,
      onChange: (event: ChangeEvent<HTMLInputElement>) =>
        setDraft(event.target.value),
      onKeyDown,
      onScroll: (event: { currentTarget: HTMLInputElement }) =>
        measure(event.currentTarget),
      /** The caret goes to the end, instead of the whole line being chosen. */
      onFocus: (event: FocusEvent<HTMLInputElement>) => {
        const field = event.currentTarget;
        const end = field.value.length;
        field.setSelectionRange(end, end);
        field.scrollLeft = field.scrollWidth;
        measure(field);
      },
      onBlur: (event: FocusEvent<HTMLInputElement>) =>
        measure(event.currentTarget),
    },
  };
}
