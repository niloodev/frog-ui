"use client";

import { CheckIcon, CopyIcon, IconButton, Input } from "@/components/atoms";

import { useCopyField } from "./CopyField.hook";
import type { CopyFieldProps } from "./CopyField.types";

const ICONS = {
  idle: <CopyIcon />,
  copied: <CheckIcon />,
  failed: <CopyIcon />,
};

/** Text that is there to be taken, such as a link or a key. */
export function CopyField({
  value,
  copyLabel = "Copy",
  copiedLabel = "Copied",
  failedLabel = "Selected, copy it by hand",
  onFocus,
  onBlur,
  ref,
  ...props
}: CopyFieldProps) {
  const { inputRef, status, selectAll, copy, leave } = useCopyField({
    value,
    ref,
  });
  const said = { idle: "", copied: copiedLabel, failed: failedLabel };

  return (
    <Input
      ref={inputRef}
      {...props}
      hint={
        status === "failed" ? (
          <span className="frog-field__message--error">{failedLabel}</span>
        ) : (
          props.hint
        )
      }
      readOnly
      value={value}
      onFocus={(event) => {
        onFocus?.(event);
        selectAll();
      }}
      onBlur={(event) => {
        onBlur?.(event);
        leave();
      }}
      suffix={
        <>
          <span
            role="status"
            className={
              status === "failed" ? "frog-sr-only" : "frog-copy-field__status"
            }
          >
            {said[status]}
          </span>
          <IconButton
            label={copyLabel}
            icon={ICONS[status]}
            size="sm"
            disabled={props.disabled}
            className="frog-copy-field__button"
            onClick={copy}
          />
        </>
      }
    />
  );
}
