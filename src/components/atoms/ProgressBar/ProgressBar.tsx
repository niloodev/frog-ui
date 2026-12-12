import { useId } from "react";
import type { CSSProperties } from "react";

import { cx, toneClass } from "@/tools";

import type { ProgressBarProps } from "./ProgressBar.types";
import { litSegments, percentOf } from "./ProgressBar.utils";

/** How much of something is done. */
export function ProgressBar({
  value,
  max = 100,
  label,
  valueText,
  variant = "segments",
  segments = 20,
  size = "md",
  tone = "accent",
  className,
  "aria-label": ariaLabel,
  ...props
}: ProgressBarProps) {
  const labelId = useId();
  const percent = value === undefined ? undefined : percentOf(value, max);
  const fill =
    variant === "segments"
      ? (litSegments(percent ?? 0, segments) / segments) * 100
      : (percent ?? 0);
  const text =
    valueText === true
      ? percent !== undefined && `${Math.round(percent)}%`
      : valueText;

  return (
    <div className={cx("frog-progress", toneClass(tone), className)} {...props}>
      {(label || text) && (
        <div className="frog-progress__head">
          {label && <span id={labelId}>{label}</span>}
          {text && (
            <span className="frog-progress__value" aria-hidden="true">
              {text}
            </span>
          )}
        </div>
      )}
      <div
        role="progressbar"
        aria-label={ariaLabel}
        aria-labelledby={label && !ariaLabel ? labelId : undefined}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent === undefined ? undefined : Math.round(percent)}
        aria-valuetext={text || undefined}
        data-indeterminate={percent === undefined || undefined}
        className={cx(
          "frog-progress__track",
          `frog-progress__track--${variant}`,
          `frog-progress__track--${size}`,
        )}
        style={
          {
            "--frog-progress": `${fill}%`,
            "--frog-segments": segments,
          } as CSSProperties
        }
      >
        <div className="frog-progress__light">
          <div className="frog-progress__fill" />
        </div>
      </div>
    </div>
  );
}
