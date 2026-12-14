import { useId } from "react";

import { Titlebar } from "@/components/atoms";
import { cx } from "@/tools";

import type { WindowProps } from "./Window.types";

/** Terminal window around any content. The dots are only decoration. */
export function Window({
  title,
  aside,
  footer,
  flush = false,
  active = false,
  titlebarProps,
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
      <Titlebar
        {...titlebarProps}
        title={title}
        titleId={titleId}
        aside={aside}
      />
      <div
        className={cx("frog-window__body", flush && "frog-window__body--flush")}
      >
        {children}
      </div>
      {footer && <footer className="frog-window__footer">{footer}</footer>}
    </section>
  );
}
