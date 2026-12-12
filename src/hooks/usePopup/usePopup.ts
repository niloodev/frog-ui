"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import type { RefObject } from "react";

const GAP = 6;
const EDGE = 8;
const ENOUGH = 200;

export interface PopupOptions {
  open: boolean;
  /** Element it hangs from. Presses inside it do not close the popup. */
  anchorRef: RefObject<HTMLElement | null>;
  /** Element with `popover="manual"`. */
  popupRef: RefObject<HTMLElement | null>;
  onClose: () => void;
  /** Takes the width of the anchor. */
  stretch?: boolean;
  /** It can scroll inside, so it stays below with less room. */
  shrinks?: boolean;
}

/** Puts an element on the top layer, beside its anchor, until someone presses outside. */
export function usePopup({
  open,
  anchorRef,
  popupRef,
  onClose,
  stretch = false,
  shrinks = false,
}: PopupOptions) {
  const closeRef = useRef(onClose);

  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);

  useLayoutEffect(() => {
    const anchor = anchorRef.current;
    const popup = popupRef.current;
    if (!open || !anchor || !popup) return;

    let upwards: boolean | undefined;
    let anchorWidth = -1;
    const place = () => {
      const box = anchor.getBoundingClientRect();
      const { clientHeight, clientWidth } = document.documentElement;
      if (box.width !== anchorWidth) {
        anchorWidth = box.width;
        if (stretch) popup.style.width = `${box.width}px`;
        popup.style.setProperty("--frog-popup-anchor", `${box.width}px`);
      }
      const { offsetHeight, offsetWidth } = popup;
      const below = clientHeight - box.bottom - GAP;
      const above = box.top - GAP;
      const wanted = shrinks ? Math.min(ENOUGH, offsetHeight) : offsetHeight;
      upwards ??= wanted > below && above > below;

      const left = Math.min(box.left, clientWidth - offsetWidth - EDGE);
      const room = Math.max(0, (upwards ? above : below) - EDGE);
      popup.dataset.side = upwards ? "top" : "bottom";
      popup.style.setProperty("--frog-popup-room", `${room}px`);
      popup.style.left = `${Math.max(EDGE, left)}px`;
      popup.style.top = upwards ? "auto" : `${box.bottom + GAP}px`;
      popup.style.bottom = upwards ? `${clientHeight - above}px` : "auto";
    };
    const onScroll = (event: Event) => {
      if (!popup.contains(event.target as Node)) place();
    };
    const onPointerDown = (event: PointerEvent) => {
      const pressed = event.composedPath();
      if (!pressed.includes(anchor) && !pressed.includes(popup)) {
        closeRef.current();
      }
    };

    popup.showPopover();
    place();
    const sizes = new ResizeObserver(place);
    sizes.observe(popup);
    sizes.observe(anchor);
    window.addEventListener("scroll", onScroll, {
      capture: true,
      passive: true,
    });
    window.addEventListener("resize", place);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      sizes.disconnect();
      window.removeEventListener("scroll", onScroll, { capture: true });
      window.removeEventListener("resize", place);
      document.removeEventListener("pointerdown", onPointerDown);
      popup.style.removeProperty("--frog-popup-room");
      if (popup.isConnected) popup.hidePopover();
    };
  }, [open, stretch, shrinks, anchorRef, popupRef]);
}
