"use client";

import { useId } from "react";

import { cx } from "@/tools";

import type { SwitchProps } from "./Switch.types";

/** Turns something on or off right away. */
export function Switch({
  label,
  description,
  side = "start",
  className,
  onChange,
  onCheckedChange,
  ...props
}: SwitchProps) {
  const labelId = useId();
  const descriptionId = useId();

  return (
    <label
      className={cx(
        "frog-switch",
        side === "end" && "frog-switch--end",
        className,
      )}
    >
      <span className="frog-switch__track">
        <input
          type="checkbox"
          role="switch"
          className="frog-switch__input"
          {...props}
          aria-labelledby={
            props["aria-labelledby"] ??
            (label && !props["aria-label"] ? labelId : undefined)
          }
          aria-describedby={
            cx(
              props["aria-describedby"],
              Boolean(description) && descriptionId,
            ) || undefined
          }
          onChange={(event) => {
            onChange?.(event);
            onCheckedChange?.(event.target.checked);
          }}
        />
        <span className="frog-switch__knob" aria-hidden="true" />
      </span>
      {(label || description) && (
        <span className="frog-switch__text">
          {label && <span id={labelId}>{label}</span>}
          {description && (
            <span id={descriptionId} className="frog-switch__description">
              {description}
            </span>
          )}
        </span>
      )}
    </label>
  );
}
