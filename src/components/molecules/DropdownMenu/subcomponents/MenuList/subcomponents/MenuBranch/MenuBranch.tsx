"use client";

import { ChevronRightIcon } from "@/components/atoms";

import { useMenuBranch } from "./MenuBranch.hook";
import type { MenuBranchProps } from "./MenuBranch.types";

/** An item that opens another menu beside it. */
export function MenuBranch({
  isOpen,
  isEntered,
  onFold,
  onReach,
  menu,
  children,
  ...props
}: MenuBranchProps) {
  const { itemRef, popupRef } = useMenuBranch({ isOpen, isEntered, onFold });

  return (
    <>
      <button
        ref={itemRef}
        type="button"
        role="menuitem"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        {...props}
      >
        {children}
        <ChevronRightIcon className="frog-menu__more" />
      </button>
      <div
        ref={popupRef}
        popover="manual"
        className="frog-menu frog-popup frog-popup-panel"
        onPointerEnter={onReach}
      >
        {isOpen && menu}
      </div>
    </>
  );
}
