"use client";

import { useEffect, useImperativeHandle, useRef, useState } from "react";
import type { MouseEvent, PointerEvent } from "react";

import { useAnchoredPopup } from "@/hooks";

import type { ContextMenuProps } from "./ContextMenu.types";

const HOLD = 500;
const SLACK = 10;

export function useContextMenu({
  disabled,
  ref,
}: Pick<ContextMenuProps, "disabled" | "ref">) {
  const areaRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement>(null);
  useImperativeHandle(ref, () => areaRef.current!);
  const [point, setPoint] = useState<{ x: number; y: number }>();
  const press = useRef({ timer: 0, x: 0, y: 0, held: false });
  const forget = () => clearTimeout(press.current.timer);
  useEffect(() => forget, []);
  const setOpen = (open: boolean) => !open && setPoint(undefined);

  const { close, popupProps } = useAnchoredPopup({
    open: point !== undefined,
    setOpen,
    triggerRef,
    anchorRef: areaRef,
    popupRef,
    point,
  });

  const isInside = (event: MouseEvent | PointerEvent) =>
    Boolean(popupRef.current?.contains(event.target as Node));
  const openAt = (place: { x: number; y: number }) => {
    triggerRef.current = document.activeElement as HTMLElement | null;
    setPoint(place);
  };

  return {
    areaRef,
    popupRef,
    open: point !== undefined,
    key: point && `${point.x} ${point.y}`,
    areaProps: {
      onPointerDown: (event: PointerEvent) => {
        press.current.held = false;
        if (disabled || event.pointerType !== "touch" || isInside(event))
          return;
        const { clientX: x, clientY: y } = event;
        forget();
        const timer = window.setTimeout(() => {
          press.current.held = true;
          openAt({ x, y });
        }, HOLD);
        press.current = { timer, x, y, held: false };
      },
      onPointerMove: (event: PointerEvent) => {
        const { x, y } = press.current;
        if (Math.hypot(event.clientX - x, event.clientY - y) > SLACK) forget();
      },
      onMouseDown: (event: MouseEvent) => {
        if (press.current.held) event.preventDefault();
      },
      onPointerUp: forget,
      onPointerCancel: forget,
      onClickCapture: (event: MouseEvent) => {
        if (!press.current.held || isInside(event)) return;
        press.current.held = false;
        event.preventDefault();
        event.stopPropagation();
      },
    },
    openFrom: (event: MouseEvent) => {
      if (isInside(event)) return;
      event.preventDefault();
      forget();
      if (press.current.held) return;
      const fromKeyboard = event.button !== 2 && event.detail === 0;
      const box = (event.target as Element).getBoundingClientRect();
      openAt(
        fromKeyboard
          ? { x: box.left, y: box.bottom }
          : { x: event.clientX, y: event.clientY },
      );
    },
    close,
    leave: () => setPoint(undefined),
    popupProps,
  };
}
