"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { KeyboardEvent, PointerEvent } from "react";

import { readColor, toHex, toHsv } from "../../ColorPicker.utils";
import type { Hsv } from "../../ColorPicker.utils";

interface EyeDropperWindow {
  EyeDropper?: new () => { open: () => Promise<{ sRGBHex: string }> };
}

const START: Hsv = { hue: 145, saturation: 0.75, brightness: 0.94 };
const STEP = 0.01;
const LEAP = 0.1;
const clamp = (value: number) => Math.min(1, Math.max(0, value));
const subscribe = () => () => undefined;

export function useColorPanel(
  color: string,
  onChoose: (color: string) => void,
  disabled = false,
  autoFocus = false,
) {
  const shadeRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (autoFocus && !disabled) shadeRef.current?.focus();
  }, [autoFocus, disabled]);
  const [kept, setKept] = useState(START);
  const [given, setGiven] = useState("");
  if (color !== given) {
    setGiven(color);
    if (color && toHex(kept) !== color) setKept(toHsv(color, kept));
  }

  const change = (next: Partial<Hsv>) => {
    const full = { ...kept, ...next };
    setKept(full);
    onChoose(toHex(full));
  };
  const follow = (event: PointerEvent<HTMLElement>) => {
    const box = shadeRef.current!.getBoundingClientRect();
    change({
      saturation: clamp((event.clientX - box.left) / box.width),
      brightness: clamp(1 - (event.clientY - box.top) / box.height),
    });
  };

  const hasEyeDropper = useSyncExternalStore(
    subscribe,
    () => "EyeDropper" in window,
    () => false,
  );

  return {
    shadeRef,
    hsv: kept,
    change,
    shadeProps: {
      onPointerDown: (event: PointerEvent<HTMLElement>) => {
        if (disabled || event.button !== 0) return;
        event.currentTarget.setPointerCapture?.(event.pointerId);
        follow(event);
      },
      onPointerMove: (event: PointerEvent<HTMLElement>) => {
        if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
          follow(event);
        }
      },
      onKeyDown: (event: KeyboardEvent) => {
        const step = event.shiftKey ? LEAP : STEP;
        const { saturation, brightness } = kept;
        const moves: Record<string, Partial<Hsv>> = {
          ArrowRight: { saturation: clamp(saturation + step) },
          ArrowLeft: { saturation: clamp(saturation - step) },
          ArrowUp: { brightness: clamp(brightness + step) },
          ArrowDown: { brightness: clamp(brightness - step) },
          PageUp: { brightness: clamp(brightness + LEAP) },
          PageDown: { brightness: clamp(brightness - LEAP) },
          Home: { saturation: 0 },
          End: { saturation: 1 },
        };
        const move = moves[event.key];
        if (!move || disabled) return;
        event.preventDefault();
        change(move);
      },
    },
    hasEyeDropper,
    /** The person may give up, which the browser tells as an error. */
    pickFromScreen: () => {
      const { EyeDropper } = window as EyeDropperWindow;
      void new EyeDropper!().open().then(
        ({ sRGBHex }) => {
          const hex = readColor(sRGBHex);
          if (hex) onChoose(hex);
        },
        () => undefined,
      );
    },
  };
}
