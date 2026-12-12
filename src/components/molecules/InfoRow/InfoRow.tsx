import type { ElementType } from "react";

import { cx, toneClass } from "@/tools";

import type { InfoRowProps } from "./InfoRow.types";

/** One fact in one line: what it is and its value. */
export function InfoRow({
  label,
  value,
  note,
  tone = "accent",
  className,
  ...props
}: InfoRowProps) {
  const Root = (props.href === undefined ? "div" : "a") as ElementType;

  return (
    <Root
      className={cx("frog-info-row", toneClass(tone), className)}
      {...props}
    >
      <span className="frog-info-row__label">{label}</span>
      <span className="frog-info-row__value">{value}</span>
      {note && <span className="frog-info-row__note">{note}</span>}
    </Root>
  );
}
