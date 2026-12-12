import { XIcon } from "@/components/atoms/Icon";
import { cx, toneClass } from "@/tools";

import type { TagProps } from "./Tag.types";

/** Quiet label for metadata, such as a genre. Can be removable. */
export function Tag({
  tone = "neutral",
  icon,
  onRemove,
  removeLabel,
  disabled = false,
  className,
  children,
  ...props
}: TagProps) {
  const name =
    removeLabel ??
    (typeof children === "string" ? `Remove ${children}` : "Remove");

  return (
    <span className={cx("frog-tag", toneClass(tone), className)} {...props}>
      <span
        className={icon ? "frog-tag__icon" : "frog-tag__light"}
        aria-hidden="true"
      >
        {icon}
      </span>
      <span className="frog-tag__label">{children}</span>
      {onRemove && (
        <button
          type="button"
          className="frog-tag__remove"
          aria-label={name}
          disabled={disabled}
          onClick={onRemove}
        >
          <XIcon size="1em" />
        </button>
      )}
    </span>
  );
}
