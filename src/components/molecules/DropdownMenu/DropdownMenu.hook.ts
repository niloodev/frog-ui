"use client";

import type { KeyboardEvent } from "react";

import { useTriggeredPopup } from "@/hooks";

import type { DropdownMenuProps } from "./DropdownMenu.types";

export function useDropdownMenu(
  options: Pick<
    DropdownMenuProps,
    "open" | "defaultOpen" | "onOpenChange" | "side" | "align" | "ref"
  >,
) {
  const { setOpen, open, ...popup } = useTriggeredPopup({
    ...options,
    slides: true,
  });

  return {
    ...popup,
    open,
    toggle: () => setOpen(!open),
    openWithArrow: (event: KeyboardEvent) => {
      if (event.key !== "ArrowDown" || open) return;
      event.preventDefault();
      setOpen(true);
    },
    leave: () => setOpen(false),
  };
}
