"use client";

import { useLayoutEffect, useRef } from "react";

import { usePopup } from "@/hooks";

import type { MenuBranchProps } from "./MenuBranch.types";

export function useMenuBranch({
  isOpen,
  isEntered,
  onFold,
}: Pick<MenuBranchProps, "isOpen" | "isEntered" | "onFold">) {
  const itemRef = useRef<HTMLButtonElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  usePopup({
    open: isOpen,
    anchorRef: itemRef,
    popupRef,
    onClose: onFold,
    side: "beside",
    slides: true,
  });

  /** With no room beside, it would cover the item under the pointer: only a press opens it. */
  useLayoutEffect(() => {
    const isSheet = popupRef.current?.dataset.side === "sheet";
    if (isOpen && !isEntered && isSheet) onFold();
  });

  return { itemRef, popupRef };
}
