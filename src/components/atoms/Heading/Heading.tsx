import { cx } from "@/tools";

import { HEADING_SIZES } from "./Heading.constants";
import type { HeadingProps } from "./Heading.types";

/** Title in the pixel face. */
export function Heading({
  level = 2,
  size = HEADING_SIZES[level],
  color = "strong",
  glow = false,
  prompt,
  cursor = false,
  className,
  children,
  ...props
}: HeadingProps) {
  const Tag = `h${level}` as const;

  return (
    <Tag
      className={cx(
        "frog-heading",
        `frog-heading--${size}`,
        color === "accent" && "frog-heading--accent",
        glow && "frog-heading--glow",
        className,
      )}
      {...props}
    >
      {prompt && (
        <span className="frog-heading__prompt" aria-hidden="true">
          {prompt}
        </span>
      )}
      {children}
      {cursor && (
        <span className="frog-heading__cursor" aria-hidden="true">
          _
        </span>
      )}
    </Tag>
  );
}
