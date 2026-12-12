"use client";

import {
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import type { FocusEvent } from "react";

import { useTopModal } from "@/hooks";

import { toasts } from "./Toaster.store";
import type { ToasterProps } from "./Toaster.types";

export function useToaster({
  limit,
  ref,
}: Pick<ToasterProps, "ref"> & { limit: number }) {
  const regionRef = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => regionRef.current!);
  const entries = useSyncExternalStore(
    toasts.subscribe,
    toasts.read,
    toasts.readOnServer,
  );
  const modal = useTopModal();
  const [held, setHeld] = useState({ pointer: false, focus: false });
  const cameFrom = useRef<HTMLElement>(null);
  const isFilled = entries.length > 0;

  useLayoutEffect(() => toasts.show(limit), [limit]);

  useLayoutEffect(() => {
    const region = regionRef.current;
    if (!region || !isFilled) return;
    region.showPopover();
    return () => {
      region.hidePopover();
      setHeld({ pointer: false, focus: false });
    };
  }, [isFilled, modal]);

  useLayoutEffect(() => {
    const region = regionRef.current;
    if (!held.focus || region?.contains(document.activeElement)) return;
    const next = region?.querySelector("button") ?? cameFrom.current;
    next?.focus();
    if (!region?.contains(next)) setHeld((now) => ({ ...now, focus: false }));
  }, [entries, held.focus]);

  const shown = entries.slice(0, limit);
  return {
    regionRef,
    modal,
    shown,
    said: shown.findLast(({ tone }) => tone !== "danger"),
    paused: isFilled && (held.pointer || held.focus),
    watch: {
      onPointerEnter: () => setHeld((now) => ({ ...now, pointer: true })),
      onPointerLeave: () => setHeld((now) => ({ ...now, pointer: false })),
      onFocus: (event: FocusEvent<HTMLElement>) => {
        const from = event.relatedTarget;
        if (
          from instanceof HTMLElement &&
          !event.currentTarget.contains(from)
        ) {
          cameFrom.current = from;
        }
        setHeld((now) => ({ ...now, focus: true }));
      },
      onBlur: (event: FocusEvent<HTMLElement>) => {
        const focus = event.currentTarget.contains(event.relatedTarget);
        setHeld((now) => ({ ...now, focus }));
      },
    },
  };
}
