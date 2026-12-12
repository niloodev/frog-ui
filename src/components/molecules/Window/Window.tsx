import { useId } from "react";

import { WindowDots } from "@/components/atoms";
import { cx } from "@/tools";

import type { WindowProps } from "./Window.types";

/** Terminal window around any content. The dots are only decoration. */
export function Window({
  title,
  aside,
  footer,
  flush = false,
  active = false,
  className,
  children,
  ...props
}: WindowProps) {
  const titleId = useId();

  return (
    <section
      aria-labelledby={titleId}
      className={cx("frog-window", active && "frog-window--active", className)}
      {...props}
    >
      <header className="frog-window__bar">
        <WindowDots size="sm" />
        <span id={titleId} className="frog-window__title">
          {title}
        </span>
        {aside && <div className="frog-window__aside">{aside}</div>}
      </header>
      <div
        className={cx("frog-window__body", flush && "frog-window__body--flush")}
      >
        {children}
      </div>
      {footer && <footer className="frog-window__footer">{footer}</footer>}
    </section>
  );
}
