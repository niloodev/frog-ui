"use client";

import { cx, mergeProps, Slot } from "@/tools";

import { useTooltip } from "./Tooltip.hook";
import type { TooltipProps } from "./Tooltip.types";

/** A few words about a control, on hover and on focus. Never the only place something is said. */
export function Tooltip({
  content,
  side = "top",
  delay = 400,
  className,
  children,
  ref,
  ...props
}: TooltipProps) {
  const { triggerRef, popupRef, ...tooltip } = useTooltip({ side, delay, ref });

  return (
    <>
      <Slot
        element={children}
        ref={triggerRef}
        aria-describedby={tooltip.id}
        {...tooltip.triggerProps}
      />
      <div
        ref={popupRef}
        id={tooltip.id}
        popover="manual"
        role="tooltip"
        {...props}
        {...mergeProps(props, tooltip.popupProps)}
        className={cx("frog-tooltip frog-popup", className)}
      >
        {content}
      </div>
    </>
  );
}
Tooltip.slotProp = "children";
