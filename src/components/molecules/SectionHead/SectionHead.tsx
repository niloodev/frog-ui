import { Heading } from "@/components/atoms";
import { cx } from "@/tools";

import type { SectionHeadProps } from "./SectionHead.types";

/** Title of a section, with a line that reaches its count or action. */
export function SectionHead({
  title,
  level = 2,
  icon,
  count,
  action,
  className,
  ...props
}: SectionHeadProps) {
  return (
    <div className={cx("frog-section-head", className)} {...props}>
      {icon && (
        <span className="frog-section-head__icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <Heading level={level} size="md">
        {title}
      </Heading>
      <span className="frog-section-head__line" aria-hidden="true" />
      {count !== undefined && (
        <span className="frog-section-head__count">{count}</span>
      )}
      {action}
    </div>
  );
}
