"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import type { RefObject } from "react";

const GAP = 8;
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
  /** Side to try first. */
  side?: "top" | "bottom" | "right";
  /** Edge of the anchor it lines up with. */
  align?: "start" | "center" | "end";
  /** Opens at this point of the screen, not beside the anchor. */
  point?: { x: number; y: number };
}

/** Puts an element on the top layer, beside its anchor, until someone presses outside. */
export function usePopup({
  open,
  anchorRef,
  popupRef,
  onClose,
  stretch = false,
  shrinks = false,
  side = "bottom",
  align = "start",
  point,
}: PopupOptions) {
  const closeRef = useRef(onClose);

  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);

  const { x: pointX, y: pointY } = point ?? {};

  useLayoutEffect(() => {
    const anchor = anchorRef.current;
    const popup = popupRef.current;
    if (!open || !anchor || !popup) return;

    const at = pointX === undefined ? undefined : { x: pointX, y: pointY! };
    let upwards: boolean | undefined;
    let anchorWidth = -1;
    const place = () => {
      const box = at
        ? new DOMRect(at.x, at.y, 0, 0)
        : anchor.getBoundingClientRect();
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
      upwards ??=
        side === "top"
          ? wanted <= above || above > below
          : wanted > below && above > below;

      if (side === "right" && box.right + GAP + offsetWidth <= clientWidth) {
        const middle = box.top + (box.height - offsetHeight) / 2;
        const lowest = clientHeight - offsetHeight - EDGE;
        popup.dataset.side = side;
        popup.style.left = `${box.right + GAP}px`;
        popup.style.top = `${Math.max(EDGE, Math.min(middle, lowest))}px`;
        popup.style.bottom = "auto";
        return;
      }
      const spare = box.width - offsetWidth;
      const shift = { start: 0, center: spare / 2, end: spare }[align];
      const left = Math.min(box.left + shift, clientWidth - offsetWidth - EDGE);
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
      const inside =
        pressed.includes(popup) || (!at && pressed.includes(anchor));
      if (!inside) {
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
  }, [
    open,
    stretch,
    shrinks,
    side,
    align,
    pointX,
    pointY,
    anchorRef,
    popupRef,
  ]);
}
