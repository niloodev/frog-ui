import { cx, toneClass } from "@/tools";

import type { StatTileProps } from "./StatTile.types";

/** One number that matters, with a little of its history. */
export function StatTile({
  label,
  value,
  unit,
  icon,
  trend,
  bars,
  tone = "accent",
  className,
  ...props
}: StatTileProps) {
  const tallest = Math.max(...(bars ?? []), 1);

  return (
    <div className={cx("frog-stat", toneClass(tone), className)} {...props}>
      <div className="frog-stat__label">
        {icon && (
          <span className="frog-stat__icon" aria-hidden="true">
            {icon}
          </span>
        )}
        {label}
      </div>
      <div className="frog-stat__row">
        <div className="frog-stat__value">
          {value}
          {unit && <span className="frog-stat__unit">{unit}</span>}
        </div>
        {bars && (
          <div className="frog-stat__bars" aria-hidden="true">
            {bars.map((bar, index) => (
              <span
                key={index}
                style={{ height: `${Math.max(6, (bar / tallest) * 100)}%` }}
              />
            ))}
          </div>
        )}
      </div>
      {trend && <div className="frog-stat__trend">{trend}</div>}
    </div>
  );
}
