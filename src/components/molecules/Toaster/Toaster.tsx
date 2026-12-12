"use client";

import { createPortal } from "react-dom";

import { cx, mergeProps } from "@/tools";

import { Toast } from "./subcomponents";
import { useToaster } from "./Toaster.hook";
import type { ToasterProps } from "./Toaster.types";

/** Where the messages of `toast()` show up. Put one in the app, inside `.frog-root`. */
export function Toaster({
  placement = "bottom-right",
  limit = 3,
  label = "Notifications",
  dismissLabel = "Dismiss",
  className,
  ref,
  ...props
}: ToasterProps) {
  const { regionRef, modal, shown, said, paused, watch } = useToaster({
    limit,
    ref,
  });

  const region = (
    <>
      <div role="status" className="frog-sr-only">
        {said && (
          <span key={said.id}>
            {said.title} {said.description}
          </span>
        )}
      </div>
      <div
        ref={regionRef}
        popover="manual"
        role="region"
        aria-label={label}
        data-paused={paused || undefined}
        className={cx("frog-toaster", `frog-toaster--${placement}`, className)}
        {...props}
        {...mergeProps(props, watch)}
      >
        <div className="frog-toaster__list">
          {shown.map((entry) => (
            <Toast
              key={entry.id}
              entry={entry}
              paused={paused}
              dismissLabel={dismissLabel}
            />
          ))}
        </div>
      </div>
    </>
  );

  return modal ? createPortal(region, modal) : region;
}
