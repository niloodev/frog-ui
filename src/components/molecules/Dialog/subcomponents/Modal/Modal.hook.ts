"use client";

import {
  useEffect,
  useId,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type { MouseEvent, PointerEvent, SyntheticEvent } from "react";

import { enterModal, useControllableState } from "@/hooks";

import type { ModalProps } from "./Modal.types";
import { firstFocus, lockScroll, wayOut } from "./Modal.utils";

export function useModal({
  open: value,
  defaultOpen = false,
  onOpenChange,
  dismissible = true,
  escapable = dismissible,
  finalFocus,
  ref,
}: Pick<
  ModalProps,
  | "open"
  | "defaultOpen"
  | "onOpenChange"
  | "dismissible"
  | "escapable"
  | "finalFocus"
  | "ref"
>) {
  const id = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  useImperativeHandle(ref, () => dialogRef.current!);
  const pressedOutside = useRef(false);
  const opener = useRef<HTMLElement | null>(null);
  const latest = useRef(finalFocus);
  useEffect(() => {
    latest.current = finalFocus;
  });

  const [open, setOpen] = useControllableState({
    value,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });
  const [present, setPresent] = useState(open);
  if (open && !present) setPresent(true);
  const [scrolls, setScrolls] = useState(false);

  const [attempts, setAttempts] = useState(0);
  /** Where the focus goes back: what was asked for, else what opened the modal, if it is still there. */
  const giveFocus = () => {
    const active = document.activeElement;
    const isLost =
      !active ||
      active === document.body ||
      !active.isConnected ||
      Boolean(dialogRef.current?.contains(active));
    if (!isLost) return;
    const back =
      latest.current?.() ??
      (opener.current?.isConnected ? opener.current : undefined);
    back?.focus();
  };

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    return () => {
      if (!dialog?.open) return;
      dialog.close();
      giveFocus();
    };
  }, []);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      const body = dialog.querySelector(".frog-modal__body");
      if (!dialog.open) {
        const active = document.activeElement;
        opener.current =
          active instanceof HTMLElement && !dialog.contains(active)
            ? active
            : null;
        dialog.showModal();
      }
      setScrolls(Boolean(body && body.scrollHeight > body.clientHeight));
      firstFocus(dialog)?.focus();
      const unlock = lockScroll();
      const leave = enterModal(dialog);
      return () => {
        unlock();
        leave();
      };
    }
    if (!dialog.open) return;
    let back = false;
    void Promise.allSettled(wayOut(dialog)).then(() => {
      if (back) return;
      dialog.close();
      setPresent(false);
      giveFocus();
    });
    return () => {
      back = true;
    };
  }, [open, attempts]);

  return {
    id,
    dialogRef,
    open,
    present,
    scrolls,
    show: () => setOpen(true),
    close: () => setOpen(false),
    events: {
      onCancel: (event: SyntheticEvent) => {
        if (event.target !== event.currentTarget) return;
        event.preventDefault();
        if (escapable) setOpen(false);
      },
      onClose: (event: SyntheticEvent<HTMLDialogElement>) => {
        if (event.target !== event.currentTarget) return;
        if (!open || event.currentTarget.open) return;
        setPresent(false);
        setOpen(false);
        setAttempts((count) => count + 1);
        giveFocus();
      },
      onPointerDown: (event: PointerEvent) => {
        pressedOutside.current = event.target === event.currentTarget;
      },
      onClick: (event: MouseEvent) => {
        const outside = event.target === event.currentTarget;
        if (outside && pressedOutside.current && dismissible) setOpen(false);
      },
    },
  };
}
