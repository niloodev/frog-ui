"use client";

import { cx, mergeProps, Slot } from "@/tools";

import { useDropdownMenu } from "./DropdownMenu.hook";
import type { DropdownMenuProps } from "./DropdownMenu.types";
import { MenuList } from "./subcomponents";

/** Actions behind one button. For a value to choose, use `Select`. */
export function DropdownMenu({
  trigger,
  items,
  label,
  open,
  defaultOpen,
  onOpenChange,
  side,
  align,
  className,
  ref,
  ...props
}: DropdownMenuProps) {
  const { triggerRef, popupRef, ...menu } = useDropdownMenu({
    open,
    defaultOpen,
    onOpenChange,
    side,
    align,
    ref,
  });

  return (
    <>
      <Slot
        element={trigger}
        ref={triggerRef}
        aria-haspopup="menu"
        aria-expanded={menu.open}
        aria-controls={menu.open ? menu.id : undefined}
        onClick={menu.toggle}
        onKeyDown={menu.openWithArrow}
      />
      <div
        ref={popupRef}
        id={menu.id}
        popover="manual"
        {...props}
        {...mergeProps(props, menu.popupProps)}
        className={cx("frog-menu frog-popup frog-popup-panel", className)}
      >
        {menu.open && (
          <MenuList
            label={label}
            items={items}
            onClose={menu.close}
            onLeave={menu.leave}
          />
        )}
      </div>
    </>
  );
}
DropdownMenu.slotProp = "trigger";
