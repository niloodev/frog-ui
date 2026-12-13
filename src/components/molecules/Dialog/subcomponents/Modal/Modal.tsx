"use client";

import { IconButton, XIcon } from "@/components/atoms";
import { cx, mergeProps, Slot } from "@/tools";

import { useModal } from "./Modal.hook";
import type { ModalProps } from "./Modal.types";
import { Frozen } from "./subcomponents";

interface BareProps {
  /** Only the content. The title is still read aloud. */
  bare?: boolean;
}

/** What `Dialog`, `AlertDialog` and `Drawer` share: a native modal with a title, a body and an end. */
export function Modal({
  trigger,
  open,
  defaultOpen,
  onOpenChange,
  title,
  description,
  footer,
  dismissible = true,
  escapable = dismissible,
  closeLabel = "Close",
  bare = false,
  finalFocus,
  className,
  children,
  ref,
  ...props
}: ModalProps & BareProps) {
  const { dialogRef, ...modal } = useModal({
    open,
    defaultOpen,
    onOpenChange,
    dismissible,
    escapable,
    finalFocus,
    ref,
  });
  const fill = (content: ModalProps["children"]) =>
    typeof content === "function" ? content(modal.close) : content;

  return (
    <>
      {trigger && (
        <Slot element={trigger} aria-haspopup="dialog" onClick={modal.show} />
      )}
      <dialog
        ref={dialogRef}
        aria-labelledby={`${modal.id}-title`}
        aria-describedby={description ? `${modal.id}-description` : undefined}
        {...props}
        {...mergeProps(props, modal.events)}
        closedby={escapable ? undefined : "none"}
        inert={!modal.open}
        data-state={modal.open ? "open" : "closing"}
        className={cx("frog-modal", className)}
      >
        {modal.present && (
          <Frozen still={!modal.open}>
            <div className="frog-modal__panel">
              <div className={bare ? "frog-sr-only" : "frog-modal__head"}>
                <h2 id={`${modal.id}-title`} className="frog-modal__title">
                  {title}
                </h2>
                {description && (
                  <p
                    id={`${modal.id}-description`}
                    className="frog-modal__description"
                  >
                    {description}
                  </p>
                )}
              </div>
              {children && (
                <div
                  className="frog-modal__body"
                  tabIndex={modal.scrolls ? 0 : undefined}
                >
                  {fill(children)}
                </div>
              )}
              {footer && <div className="frog-modal__foot">{fill(footer)}</div>}
              {dismissible && !bare && (
                <IconButton
                  label={closeLabel}
                  icon={<XIcon />}
                  size="sm"
                  className="frog-modal__close"
                  onClick={modal.close}
                />
              )}
            </div>
          </Frozen>
        )}
      </dialog>
    </>
  );
}
