"use client";

import { useEffect } from "react";

import { useTriggeredPopup } from "@/hooks";
import { FOCUSABLE } from "@/tools";

import type { PopoverProps } from "./Popover.types";

export function usePopover(
  options: Pick<
    PopoverProps,
    "open" | "defaultOpen" | "onOpenChange" | "side" | "align" | "ref"
  >,
) {
  const { setOpen, popupRef, open, ...popup } = useTriggeredPopup(options);

  useEffect(() => {
    const element = popupRef.current;
    if (!open) return;
    (element?.querySelector<HTMLElement>(FOCUSABLE) ?? element)?.focus();
  }, [open, popupRef]);

  return { ...popup, popupRef, open, toggle: () => setOpen(!open) };
}
