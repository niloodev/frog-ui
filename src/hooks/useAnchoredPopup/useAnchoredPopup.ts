"use client";

import { useEffect, useRef } from "react";
import type { FocusEvent, KeyboardEvent, RefObject } from "react";

import { usePopup } from "@/hooks/usePopup";
import type { PopupOptions } from "@/hooks/usePopup";

interface AnchoredPopupOptions extends Omit<PopupOptions, "onClose"> {
  setOpen: (open: boolean) => void;
  /** What opened it, and gets the focus back. */
  triggerRef: RefObject<HTMLElement | null>;
}

/** Popup that takes the focus: Escape gives it back, and leaving it closes. */
export function useAnchoredPopup({
  setOpen,
  triggerRef,
  ...popup
}: AnchoredPopupOptions) {
  const { open, popupRef } = popup;
  usePopup({ ...popup, onClose: () => setOpen(false) });

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus({ preventScroll: popup.point !== undefined });
  };
  const latest = useRef(close);
  useEffect(() => {
    latest.current = close;
  });

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      event.preventDefault();
      latest.current();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return {
    close,
    popupProps: {
      onKeyDown: (event: KeyboardEvent) => {
        if (event.key !== "Escape" || event.defaultPrevented) return;
        event.preventDefault();
        event.stopPropagation();
        close();
      },
      onBlur: (event: FocusEvent) => {
        const next = event.relatedTarget;
        if (
          next &&
          next !== triggerRef.current &&
          !popupRef.current?.contains(next)
        ) {
          setOpen(false);
        }
      },
    },
  };
}
