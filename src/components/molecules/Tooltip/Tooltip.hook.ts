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
  isEmpty,
}: Pick<TooltipProps, "side" | "ref"> & { delay: number; isEmpty: boolean }) {
  const id = useId();
  const triggerRef = useRef<HTMLElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => popupRef.current!);
  const [asked, setOpen] = useState(false);
  const open = asked && !isEmpty;
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const later = (next: boolean, wait: number) => {
    clearTimeout(timer.current);
    if (next && isEmpty) return;
    timer.current = setTimeout(() => setOpen(next), wait);
  };
  const now = (next: boolean) => {
    clearTimeout(timer.current);
    setOpen(next && !isEmpty);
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
      /** The focus may land inside the trigger, such as the radio of a segment. */
      onFocus: (event: FocusEvent<HTMLElement>) => {
        if ((event.target as Element).matches(":focus-visible")) now(true);
      },
      onBlur: () => now(false),
    },
    popupProps: {
      onPointerEnter: () => later(true, 0),
      onPointerLeave: () => later(false, LEAVE),
    },
  };
}
