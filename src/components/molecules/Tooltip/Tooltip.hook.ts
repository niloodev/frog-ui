"use client";

import { useEffect, useId, useImperativeHandle, useRef, useState } from "react";
import type { FocusEvent, PointerEvent } from "react";

import { usePopup } from "@/hooks";

import type { TooltipProps } from "./Tooltip.types";

const LEAVE = 120;

export function useTooltip({
  side,
  delay,
  ref,
}: Pick<TooltipProps, "side" | "ref"> & { delay: number }) {
  const id = useId();
  const triggerRef = useRef<HTMLElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => popupRef.current!);
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const later = (next: boolean, wait: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(next), wait);
  };
  const now = (next: boolean) => {
    clearTimeout(timer.current);
    setOpen(next);
  };
  usePopup({
    open,
    anchorRef: triggerRef,
    popupRef,
    onClose: () => now(false),
    side,
    align: "center",
  });

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (!open) return;
    const hide = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setOpen(false);
    };
    document.addEventListener("keydown", hide, true);
    return () => document.removeEventListener("keydown", hide, true);
  }, [open]);

  return {
    id,
    triggerRef,
    popupRef,
    triggerProps: {
      onPointerEnter: (event: PointerEvent) => {
        if (event.pointerType !== "touch") later(true, delay);
      },
      onPointerLeave: () => later(false, LEAVE),
      onPointerDown: () => now(false),
      onFocus: (event: FocusEvent<HTMLElement>) => {
        if (event.currentTarget.matches(":focus-visible")) now(true);
      },
      onBlur: () => now(false),
    },
    popupProps: {
      onPointerEnter: () => later(true, 0),
      onPointerLeave: () => later(false, LEAVE),
    },
  };
}
