import type { ElementType } from "react";

import { cx, toneClass } from "@/tools";

import type { InfoRowProps } from "./InfoRow.types";

/** One fact: what it is and its value. A long note goes under the value. */
export function InfoRow({
  label,
  value,
  note,
  variant = "framed",
  tone = "accent",
  className,
  ...props
}: InfoRowProps) {
  const Root = (props.href === undefined ? "div" : "a") as ElementType;

  return (
    <Root
      className={cx(
        "frog-info-row",
        `frog-info-row--${variant}`,
        toneClass(tone),
        className,
      )}
      {...props}
    >
      <span className="frog-info-row__label">{label}</span>
      <span className="frog-info-row__body">
        <span className="frog-info-row__value">{value}</span>
        {note && <span className="frog-info-row__note">{note}</span>}
      </span>
    </Root>
  );
}
