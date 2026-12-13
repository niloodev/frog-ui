"use client";

import { useEffect, useId, useState } from "react";
import type { MouseEvent } from "react";

const WIDE = "(width >= 60rem)";

export function useAppShell() {
  const id = useId();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const wide = window.matchMedia(WIDE);
    const close = () => setOpen(false);
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, [open]);

  return {
    mainId: `${id}-main`,
    open,
    setOpen,
    skip: (event: MouseEvent) => {
      event.preventDefault();
      document.getElementById(`${id}-main`)?.focus();
    },
    leave: (event: MouseEvent) => {
      const chosen = (event.target as Element).closest("a, [data-place]");
      if (chosen) setOpen(false);
    },
  };
}
