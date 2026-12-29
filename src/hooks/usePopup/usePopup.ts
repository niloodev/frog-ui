"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import type { RefObject } from "react";

const GAP = 8;
const EDGE = 8;
const ENOUGH = 200;
const LAP = 2;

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
  /** With no room for all of it on either side, it covers the anchor before it scrolls inside. */
  slides?: boolean;
  /** Side to try first. `beside` is for a menu next to its item: it goes on to the side of the menu before it, or covers that one like a new sheet. */
  side?: "top" | "bottom" | "right" | "beside";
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
  slides = false,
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
      const tallest = clientHeight - 2 * EDGE;
      if (slides) popup.style.setProperty("--frog-popup-room", `${tallest}px`);
      if (side === "beside") popup.style.minWidth = popup.style.minHeight = "";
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
      if (side === "beside") {
        const parent = anchor.closest<HTMLElement>("[popover]") ?? anchor;
        const sheet = parent.getBoundingClientRect();
        const after = box.right + LAP;
        const before = box.left - LAP - offsetWidth;
        const fitsAfter = after + offsetWidth + EDGE <= clientWidth;
        const goesBefore =
          before >= EDGE && (!fitsAfter || parent.dataset.side === "left");
        const to = goesBefore ? "left" : fitsAfter ? "right" : "sheet";
        let left = goesBefore ? before : after;
        let top = box.top - EDGE / 2;
        if (to === "sheet") {
          popup.style.minWidth = `${sheet.width}px`;
          popup.style.minHeight = `${sheet.height}px`;
          left = sheet.left;
          top = sheet.top;
        }
        const wide =
          to === "sheet" ? Math.max(offsetWidth, sheet.width) : offsetWidth;
        const high =
          to === "sheet" ? Math.max(offsetHeight, sheet.height) : offsetHeight;
        popup.dataset.side = to;
        popup.style.left = `${Math.max(EDGE, Math.min(left, clientWidth - wide - EDGE))}px`;
        popup.style.top = `${Math.max(EDGE, Math.min(top, clientHeight - high - EDGE))}px`;
        popup.style.bottom = "auto";
        return;
      }
      const spare = box.width - offsetWidth;
      const shift = { start: 0, center: spare / 2, end: spare }[align];
      const left = Math.min(box.left + shift, clientWidth - offsetWidth - EDGE);
      popup.style.left = `${Math.max(EDGE, left)}px`;
      const room = Math.max(0, (upwards ? above : below) - EDGE);
      if (slides && offsetHeight > room) {
        popup.dataset.side = "over";
        popup.style.top = `${upwards ? EDGE : clientHeight - EDGE - offsetHeight}px`;
        popup.style.bottom = "auto";
        return;
      }
      popup.dataset.side = upwards ? "top" : "bottom";
      if (!slides) popup.style.setProperty("--frog-popup-room", `${room}px`);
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
    slides,
    side,
    align,
    pointX,
    pointY,
    anchorRef,
    popupRef,
  ]);
}
