"use client";

import { Button } from "@/components/atoms";
import { ALERT_ICONS } from "@/components/atoms/Alert";
import { Modal } from "@/components/molecules/Dialog";
import { cx, toneClass } from "@/tools";

import { useAlertDialog } from "./AlertDialog.hook";
import type { AlertDialogProps } from "./AlertDialog.types";

/** A question that has to be answered before going on. Starts on the safe answer, which is also what Escape means. */
export function AlertDialog({
  tone = "warning",
  title,
  icon,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  onConfirm,
  onError,
  className,
  ...props
}: AlertDialogProps) {
  const { waiting, confirm } = useAlertDialog({ onConfirm, onError });
  const ToneIcon = ALERT_ICONS[tone === "danger" ? "warning" : tone];

  return (
    <Modal
      role="alertdialog"
      dismissible={false}
      escapable={!waiting}
      className={cx(
        "frog-dialog frog-dialog--sm frog-alert-dialog",
        toneClass(tone),
        className,
      )}
      title={
        <>
          <span className="frog-alert-dialog__icon" aria-hidden="true">
            {icon ?? <ToneIcon />}
          </span>
          {title}
        </>
      }
      footer={(close) => (
        <>
          <Button
            variant="secondary"
            data-autofocus
            disabled={waiting}
            onClick={close}
          >
            {cancelLabel}
          </Button>
          <Button
            variant={tone === "danger" ? "danger" : "primary"}
            data-accent={tone === "warning" ? "amber" : undefined}
            loading={waiting}
            onClick={() => void confirm(close)}
          >
            {confirmLabel}
          </Button>
        </>
      )}
      {...props}
    />
  );
}
AlertDialog.slotProp = "trigger";
