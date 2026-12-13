"use client";

import { useEffect, useRef } from "react";

import { useControllableState, useTopModal } from "@/hooks";

import type { CommandPaletteProps } from "./CommandPalette.types";

export function useCommandPalette({
  open: value,
  defaultOpen = false,
  onOpenChange,
  hotkey,
}: Pick<
  CommandPaletteProps,
  "open" | "defaultOpen" | "onOpenChange" | "hotkey"
>) {
  const [open, setOpen] = useControllableState({
    value,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });
  const isBlocked = useTopModal() !== undefined && !open;

  const toggle = useRef(() => setOpen(!open));
  useEffect(() => {
    toggle.current = () => setOpen(!open);
  });

  useEffect(() => {
    if (!hotkey) return;
    const onKeyDown = (event: KeyboardEvent) => {
      const isAsked =
        (event.ctrlKey || event.metaKey) &&
        !event.altKey &&
        !event.shiftKey &&
        event.key.toLowerCase() === hotkey.toLowerCase();
      if (!isAsked || isBlocked) return;
      if (event.defaultPrevented || event.isComposing) return;
      event.preventDefault();
      if (!event.repeat) toggle.current();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [hotkey, isBlocked]);

  return { open, setOpen };
}
