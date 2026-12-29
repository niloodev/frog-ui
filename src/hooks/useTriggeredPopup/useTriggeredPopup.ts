"use client";

import { useId, useImperativeHandle, useRef } from "react";
import type { Ref } from "react";

import { useAnchoredPopup } from "@/hooks/useAnchoredPopup";
import { useControllableState } from "@/hooks/useControllableState";
import type { PopupOptions } from "@/hooks/usePopup";

interface TriggeredPopupOptions extends Pick<
  PopupOptions,
  "side" | "align" | "slides"
> {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  ref?: Ref<HTMLDivElement>;
}

/** Popup that a single element opens and closes, with the state in the parent or here. */
export function useTriggeredPopup({
  open: value,
  defaultOpen = false,
  onOpenChange,
  ref,
  ...placement
}: TriggeredPopupOptions) {
  const id = useId();
  const triggerRef = useRef<HTMLElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => popupRef.current!);
  const [open, setOpen] = useControllableState({
    value,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });
  const { close, popupProps } = useAnchoredPopup({
    open,
    setOpen,
    triggerRef,
    anchorRef: triggerRef,
    popupRef,
    ...placement,
  });

  return { id, triggerRef, popupRef, open, setOpen, close, popupProps };
}
