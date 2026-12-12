"use client";

import { useEffect, useRef } from "react";
import type { RefObject } from "react";

/** Runs when the form around an element is reset, as React does after an action. */
export function useFormReset(
  ref: RefObject<HTMLElement | null>,
  onReset: () => void,
) {
  const latest = useRef(onReset);

  useEffect(() => {
    latest.current = onReset;
  }, [onReset]);

  useEffect(() => {
    const form = ref.current?.closest("form");
    if (!form) return;
    const listen = () => latest.current();
    form.addEventListener("reset", listen);
    return () => form.removeEventListener("reset", listen);
  }, [ref]);
}
