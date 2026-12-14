import { Heading } from "@/components/atoms";
import { cx, toneClass } from "@/tools";

import type { EmptyStateProps } from "./EmptyState.types";

/** What to show when there is nothing to show: why, and what to do next. */
export function EmptyState({
  title,
  titleLevel = 3,
  art,
  action,
  outlined = false,
  tone,
  className,
  children,
  ...props
}: EmptyStateProps) {
  return (
    <div
      className={cx(
        "frog-empty",
        outlined && "frog-empty--outlined",
        className,
      )}
      {...props}
    >
      {art && (
        <div
          className={cx("frog-empty__art", tone && toneClass(tone))}
          data-tone={tone}
          aria-hidden="true"
        >
          {art}
        </div>
      )}
      <Heading level={titleLevel} size="sm">
        {title}
      </Heading>
      {children && <div className="frog-empty__text">{children}</div>}
      {action && <div className="frog-empty__action">{action}</div>}
    </div>
  );
}
