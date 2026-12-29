"use client";

import { useEffect, useImperativeHandle, useRef, useState } from "react";
import type { MouseEvent, PointerEvent } from "react";

import { useAnchoredPopup } from "@/hooks";

import type { ContextMenuProps } from "./ContextMenu.types";

const HOLD = 500;
const SLACK = 10;

/** Presses an area already answers, so the areas around it leave them alone. */
const taken = new WeakSet<Event>();

interface Place {
  x: number;
  y: number;
  target: Element;
  isPointed: boolean;
}

export function useContextMenu({
  items,
  label,
  disabled,
  ref,
}: Pick<ContextMenuProps, "items" | "label" | "disabled" | "ref">) {
  const areaRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement>(null);
  useImperativeHandle(ref, () => areaRef.current!);
  const [point, setPoint] = useState<Place>();
  const press = useRef({ timer: 0, x: 0, y: 0, held: false });
  const forget = () => clearTimeout(press.current.timer);
  useEffect(() => forget, []);
  const setOpen = (open: boolean) => !open && setPoint(undefined);

  const menuOf = (target: Element) => {
    const found = typeof items === "function" ? items(target) : items;
    if (!found?.length) return undefined;
    return {
      items: found,
      label: typeof label === "function" ? label(target) : label,
    };
  };
  const shown = point && menuOf(point.target);
  const open = shown !== undefined;

  const { close, popupProps } = useAnchoredPopup({
    open,
    setOpen,
    triggerRef,
    anchorRef: areaRef,
    popupRef,
    point,
    slides: true,
  });

  const isLost = point !== undefined && !open;
  useEffect(() => {
    if (isLost) close();
  });

  const isInside = (event: MouseEvent | PointerEvent) =>
    Boolean(popupRef.current?.contains(event.target as Node));
  const openAt = (place: Place) => {
    triggerRef.current = document.activeElement as HTMLElement | null;
    setPoint(place);
  };

  return {
    areaRef,
    popupRef,
    open,
    shown,
    isPointed: point?.isPointed,
    key: point && `${point.x} ${point.y}`,
    areaProps: {
      onPointerDown: (event: PointerEvent) => {
        press.current.held = false;
        if (isInside(event)) taken.add(event.nativeEvent);
        if (disabled || event.pointerType !== "touch") return;
        const { clientX: x, clientY: y } = event;
        const target = event.target as Element;
        if (taken.has(event.nativeEvent) || !menuOf(target)) return;
        taken.add(event.nativeEvent);
        forget();
        const timer = window.setTimeout(() => {
          press.current.held = true;
          openAt({ x, y, target, isPointed: true });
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
      const target = event.target as Element;
      if (isInside(event)) taken.add(event.nativeEvent);
      if (taken.has(event.nativeEvent) || !menuOf(target)) return;
      event.preventDefault();
      forget();
      if (press.current.held) return;
      const fromKeyboard = event.button !== 2 && event.detail === 0;
      const box = target.getBoundingClientRect();
      openAt(
        fromKeyboard
          ? { x: box.left, y: box.bottom, target, isPointed: false }
          : { x: event.clientX, y: event.clientY, target, isPointed: true },
      );
    },
    close,
    leave: () => setPoint(undefined),
    popupProps,
  };
}
