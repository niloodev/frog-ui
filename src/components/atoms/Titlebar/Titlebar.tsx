import { WindowDots } from "@/components/atoms/WindowDots";
import { cx } from "@/tools";

import type { TitlebarProps } from "./Titlebar.types";

/** Title bar of a terminal window: dots, a title and what goes at the end. */
export function Titlebar({
  title,
  titleId,
  aside,
  dots = true,
  className,
  ...props
}: TitlebarProps) {
  return (
    <div
      data-plain={!dots || undefined}
      className={cx("frog-titlebar", className)}
      {...props}
    >
      {dots && <WindowDots size="sm" />}
      <span id={titleId} className="frog-titlebar__title">
        {title}
      </span>
      {aside && <div className="frog-titlebar__aside">{aside}</div>}
    </div>
  );
}
