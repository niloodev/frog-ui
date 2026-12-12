import { cx, initialsOf, toneClass } from "@/tools";

import { STATUS_TONES } from "./Avatar.constants";
import type { AvatarProps } from "./Avatar.types";
import { toneOf } from "./Avatar.utils";

/** Square portrait, with pixel initials when there is no image. */
export function Avatar({
  name,
  src,
  initials = initialsOf(name),
  lettering = "display",
  variant = "tinted",
  size = "md",
  tone = toneOf(name),
  status,
  statusLabel = status,
  decorative = false,
  className,
  ...props
}: AvatarProps) {
  return (
    <span
      {...(decorative
        ? { "aria-hidden": true }
        : {
            role: "img",
            "aria-label": status ? `${name}, ${statusLabel}` : name,
          })}
      className={cx(
        "frog-avatar",
        `frog-avatar--${size}`,
        variant === "plain" && "frog-avatar--plain",
        lettering === "pixel" && "frog-avatar--pixel",
        toneClass(tone),
        className,
      )}
      {...props}
    >
      <span className="frog-avatar__face">
        {initials}
        {src && <img src={src} alt="" className="frog-avatar__image" />}
      </span>
      {status && (
        <span
          className={cx("frog-avatar__status", toneClass(STATUS_TONES[status]))}
        />
      )}
    </span>
  );
}
