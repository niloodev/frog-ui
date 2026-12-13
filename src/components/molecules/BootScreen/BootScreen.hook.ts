"use client";

import { useEffect, useImperativeHandle, useRef, useState } from "react";
import type { AnimationEvent, KeyboardEvent, Ref } from "react";

interface BootScreenHookOptions {
  ref: Ref<HTMLElement> | undefined;
  /** Nothing to boot: ready from the start. */
  isEmpty: boolean;
  fullscreen: boolean;
  onEnter: () => void;
}

/** Longest the screen waits for its closing animation before it lets go. */
const CLOSING = 400;
/** A press this soon after the start button shows up belongs to the skip before it. */
const SETTLING = 300;

export function useBootScreen({
  ref,
  isEmpty,
  fullscreen,
  onEnter,
}: BootScreenHookOptions) {
  const [isDone, setIsDone] = useState(false);
  const [isSkipped, setIsSkipped] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);
  const screenRef = useRef<HTMLElement>(null);
  const enterRef = useRef<HTMLButtonElement>(null);
  const asked = useRef<"key" | "pointer">(undefined);
  const closing = useRef<ReturnType<typeof setTimeout>>(undefined);
  const hasEntered = useRef(false);
  const readyAt = useRef(0);
  useImperativeHandle(ref, () => screenRef.current!, []);
  const isReady = isDone || isEmpty;

  useEffect(() => {
    if (!fullscreen || isReady) return;
    const onEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Escape") return;
      asked.current = "key";
      setIsSkipped(true);
    };
    document.addEventListener("keydown", onEscape);
    return () => document.removeEventListener("keydown", onEscape);
  }, [fullscreen, isReady]);

  useEffect(() => {
    if (!isReady) return;
    readyAt.current = Date.now();
    const active = document.activeElement;
    const isInside = Boolean(active && screenRef.current?.contains(active));
    const isFree = !active || active === document.body;
    if (!isInside && !asked.current && !(fullscreen && isFree)) return;
    const isTouch = window.matchMedia?.("(pointer: coarse)").matches;
    const options: FocusOptions = {
      preventScroll: true,
      focusVisible: asked.current === "pointer" || isTouch ? false : undefined,
    };
    enterRef.current?.focus(options);
  }, [isReady, fullscreen]);

  useEffect(() => () => clearTimeout(closing.current), []);

  const finish = () => {
    if (hasEntered.current) return;
    hasEntered.current = true;
    clearTimeout(closing.current);
    onEnter();
  };

  return {
    screenRef,
    enterRef,
    isReady,
    isSkipped,
    isLeaving,
    onDone: () => setIsDone(true),
    skip: (event: { detail: number }) => {
      asked.current = event.detail > 0 ? "pointer" : "key";
      setIsSkipped(true);
    },
    /** Closes like a tube switched off, then calls `onEnter`. Without motion, at once. */
    enter: (event: { detail: number }) => {
      const isEcho =
        event.detail > 1 || Date.now() - readyAt.current < SETTLING;
      if (isEcho || closing.current !== undefined || hasEntered.current) return;
      const still = window.matchMedia?.(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      closing.current = setTimeout(finish, still ? 0 : CLOSING);
      if (!still) setIsLeaving(true);
    },
    onAnimationEnd: (event: AnimationEvent<HTMLElement>) => {
      if (isLeaving && event.animationName === "frog-boot-off") finish();
    },
    /** Escape shows every line at once. Full screen, it works from anywhere. */
    onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
      if (event.key !== "Escape" || isReady) return;
      asked.current = "key";
      setIsSkipped(true);
    },
  };
}
