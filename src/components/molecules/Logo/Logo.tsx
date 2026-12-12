import { FrogMark } from "@/components/atoms";
import { cx } from "@/tools";

import type { LogoProps } from "./Logo.types";

/** Mark in its tile, with the name of the product. */
export function Logo({
  name,
  mark,
  size = "md",
  cursor = true,
  className,
  ...props
}: LogoProps) {
  return (
    <span
      className={cx("frog-logo", `frog-logo--${size}`, className)}
      {...props}
    >
      <span className="frog-logo__tile" aria-hidden="true">
        {mark ?? <FrogMark size="100%" />}
      </span>
      <span className="frog-logo__name">
        {name}
        {cursor && (
          <span className="frog-logo__cursor" aria-hidden="true">
            _
          </span>
        )}
      </span>
    </span>
  );
}
