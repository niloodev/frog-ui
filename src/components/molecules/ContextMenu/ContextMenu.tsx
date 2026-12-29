"use client";

import { MenuList } from "@/components/molecules/DropdownMenu";
import { cx, mergeProps } from "@/tools";

import { useContextMenu } from "./ContextMenu.hook";
import type { ContextMenuProps } from "./ContextMenu.types";

/** A menu on right click, long press or the menu key. Nobody sees it is there, so keep another way to the same actions. */
export function ContextMenu({
  items,
  label,
  disabled = false,
  className,
  onContextMenu,
  children,
  ref,
  ...props
}: ContextMenuProps) {
  const { areaRef, popupRef, ...menu } = useContextMenu({
    items,
    label,
    disabled,
    ref,
  });

  return (
    <div
      ref={areaRef}
      data-open={menu.open || undefined}
      className={cx("frog-context-menu", className)}
      {...props}
      {...mergeProps(props, menu.areaProps)}
      onContextMenu={(event) => {
        onContextMenu?.(event);
        if (!disabled && !event.defaultPrevented) menu.openFrom(event);
      }}
    >
      {children}
      <div
        ref={popupRef}
        popover="manual"
        {...menu.popupProps}
        className="frog-menu frog-popup frog-popup-panel"
      >
        {menu.shown && (
          <MenuList
            key={menu.key}
            {...menu.shown}
            isPointed={menu.isPointed}
            onClose={menu.close}
            onLeave={menu.leave}
          />
        )}
      </div>
    </div>
  );
}
