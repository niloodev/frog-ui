import { ExternalLinkIcon } from "@/components/atoms/Icon";
import { cx } from "@/tools";

import type { LinkProps } from "./Link.types";
import { splitTail } from "./Link.utils";

/** Link inside text. For actions that look like buttons, use Button with href. */
export function Link({
  external = false,
  variant = "default",
  lettering = "mono",
  newTabLabel = "(opens in a new tab)",
  rel,
  className,
  children,
  ...props
}: LinkProps) {
  const [start, end] = splitTail(children);

  return (
    <a
      className={cx(
        "frog-link",
        `frog-link--${variant}`,
        lettering === "pixel" && "frog-link--pixel",
        className,
      )}
      {...(external && { target: "_blank" })}
      {...props}
      rel={cx(external && "noreferrer", rel) || undefined}
    >
      {external ? (
        <>
          {start}
          <span className="frog-link__end">
            {end}
            <ExternalLinkIcon size="0.85em" className="frog-link__icon" />
          </span>
          <span className="frog-sr-only"> {newTabLabel}</span>
        </>
      ) : (
        children
      )}
    </a>
  );
}
