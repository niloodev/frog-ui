"use client";

import { useEffect, useRef, useState } from "react";

import type { TypingTextProps } from "./TypingText.types";

type TypingTextHookProps = Pick<
  TypingTextProps,
  "text" | "speed" | "chunk" | "delay" | "onDone"
>;

export function useTypingText({
  text,
  speed = 28,
  chunk = 1,
  delay = 0,
  onDone,
}: TypingTextHookProps) {
  const [typed, setTyped] = useState({ text, length: 0 });
  const onDoneRef = useRef(onDone);

  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    const still = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let length = still ? text.length : 0;
    let timer: ReturnType<typeof setTimeout>;

    const type = () => {
      setTyped({ text, length });
      if (length >= text.length) {
        onDoneRef.current?.();
        return;
      }
      length = Math.min(text.length, length + chunk);
      timer = setTimeout(type, speed);
    };

    timer = setTimeout(type, still ? 0 : delay);
    return () => clearTimeout(timer);
  }, [text, speed, chunk, delay]);

  return typed.text === text ? text.slice(0, typed.length) : "";
}
