import { WindowDots } from "@/components/atoms";
import { cx } from "@/tools";

import type { TopbarProps } from "./Topbar.types";

/** Bar at the top of a page, shaped like the one of a window. Children go to the end. */
export function Topbar({
  brand,
  title,
  sticky = false,
  flush = false,
  className,
  children,
  ...props
}: TopbarProps) {
  return (
    <header
      className={cx("frog-topbar", sticky && "frog-topbar--sticky", className)}
      data-flush={flush || undefined}
      {...props}
    >
      <div className="frog-topbar__inner">
        <div className="frog-topbar__brand">{brand ?? <WindowDots />}</div>
        {title && <div className="frog-topbar__title">{title}</div>}
        <div className="frog-topbar__end">{children}</div>
      </div>
    </header>
  );
}
