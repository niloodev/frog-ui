"use client";

import { cx, mergeProps, Slot } from "@/tools";

import { usePopover } from "./Popover.hook";
import type { PopoverProps } from "./Popover.types";

/** Something small to do beside a button, with the page still at hand. */
export function Popover({
  trigger,
  open,
  defaultOpen,
  onOpenChange,
  title,
  side,
  align,
  className,
  children,
  ref,
  ...props
}: PopoverProps) {
  const { triggerRef, popupRef, ...popover } = usePopover({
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
        aria-haspopup="dialog"
        aria-expanded={popover.open}
        aria-controls={popover.open ? popover.id : undefined}
        onClick={popover.toggle}
      />
      <div
        ref={popupRef}
        id={popover.id}
        popover="manual"
        role="dialog"
        tabIndex={-1}
        aria-labelledby={title ? `${popover.id}-title` : undefined}
        {...props}
        {...mergeProps(props, popover.popupProps)}
        className={cx("frog-popover frog-popup frog-popup-panel", className)}
      >
        {popover.open && (
          <>
            {title && (
              <div id={`${popover.id}-title`} className="frog-popover__title">
                {title}
              </div>
            )}
            {typeof children === "function"
              ? children(popover.close)
              : children}
          </>
        )}
      </div>
    </>
  );
}
Popover.slotProp = "trigger";
