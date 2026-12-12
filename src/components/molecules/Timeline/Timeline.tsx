import { cx } from "@/tools";

import type { TimelineItemProps, TimelineProps } from "./Timeline.types";

/** Events in order, along a line. Put TimelineItem inside. */
export function Timeline({
  variant = "lit",
  className,
  ...props
}: TimelineProps) {
  return (
    <ol
      className={cx("frog-timeline", `frog-timeline--${variant}`, className)}
      {...props}
    />
  );
}

/** One event of a Timeline. Takes any content, even another Timeline. */
export function TimelineItem({
  className,
  contentProps,
  children,
  ...props
}: TimelineItemProps) {
  return (
    <li className={cx("frog-timeline__item", className)} {...props}>
      <span className="frog-timeline__marker" aria-hidden="true" />
      <div {...contentProps}>{children}</div>
    </li>
  );
}
