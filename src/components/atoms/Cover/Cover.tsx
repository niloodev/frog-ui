import type { CSSProperties } from "react";

import { cx, initialsOf, toneClass, toneStyle } from "@/tools";

import type { CoverProps } from "./Cover.types";

/** Cover of an item: its picture or, without one, its initials over a screen in its color. */
export function Cover({
  title,
  src,
  alt,
  art,
  tone = "accent",
  color,
  aspect = 3 / 4,
  glow = false,
  loading = "lazy",
  className,
  style,
  children,
  ...props
}: CoverProps) {
  return (
    <div
      data-glow={glow || undefined}
      data-colored={color ? true : undefined}
      className={cx("frog-cover", toneClass(tone), className)}
      style={toneStyle(color, {
        "--frog-cover-aspect": aspect,
        ...style,
      } as CSSProperties)}
      {...props}
    >
      <div
        role={alt ? "img" : undefined}
        aria-label={alt}
        className="frog-cover__face"
      >
        <span
          className={art ? "frog-cover__art" : "frog-cover__initials"}
          aria-hidden="true"
        >
          {art ?? initialsOf(title)}
        </span>
        {src && (
          <img
            src={src}
            alt=""
            loading={loading}
            decoding="async"
            className="frog-cover__image"
          />
        )}
      </div>
      {children}
    </div>
  );
}
