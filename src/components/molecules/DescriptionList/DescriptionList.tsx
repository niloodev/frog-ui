import type { CSSProperties } from "react";

import { cx } from "@/tools";

import type { DescriptionListProps } from "./DescriptionList.types";

/** Facts about one thing, each with its name. */
export function DescriptionList({
  items,
  direction = "row",
  columns = 1,
  divided = false,
  className,
  style,
  ...props
}: DescriptionListProps) {
  return (
    <dl
      data-divided={divided || undefined}
      className={cx("frog-facts", `frog-facts--${direction}`, className)}
      style={{ "--frog-facts-columns": columns, ...style } as CSSProperties}
      {...props}
    >
      {items.map(({ id, label, value }, index) => (
        <div key={id ?? index} className="frog-facts__item">
          <dt className="frog-facts__label">{label}</dt>
          <dd className="frog-facts__value">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
