import { cx, initialsOf, toneClass, toneStyle } from "@/tools";

import type { FeaturedCardProps } from "./FeaturedCard.types";

/** Wide card for what comes next, with giant initials behind it. */
export function FeaturedCard({
  title,
  titleLevel = 3,
  kind,
  icon,
  caption,
  src,
  art,
  tone,
  color,
  action,
  href,
  onSelect,
  className,
  style,
  children,
  ...props
}: FeaturedCardProps) {
  const Title = `h${titleLevel}` as const;

  return (
    <article
      className={cx(
        "frog-featured",
        toneClass(tone ?? "accent"),
        Boolean(href || onSelect) && "frog-featured--interactive",
        className,
      )}
      data-colored={color ? true : undefined}
      style={toneStyle(color, style)}
      {...props}
    >
      {(art || (!src && !action)) && (
        <span
          className={art ? "frog-featured__art" : "frog-featured__initials"}
          aria-hidden="true"
        >
          {art ?? initialsOf(title)}
        </span>
      )}
      {src && <img src={src} alt="" className="frog-featured__image" />}
      {src && <span className="frog-featured__veil" aria-hidden="true" />}
      <div
        className={cx(
          "frog-featured__head",
          color && (tone ? toneClass(tone) : "frog-featured__head--plain"),
        )}
      >
        {icon && (
          <span className="frog-featured__icon" aria-hidden="true">
            {icon}
          </span>
        )}
        {kind && <span className="frog-featured__kind">{kind}</span>}
        {caption && <span className="frog-featured__caption">{caption}</span>}
        {action && <div className="frog-featured__action">{action}</div>}
      </div>
      <div className="frog-featured__body">
        <Title className="frog-featured__title">
          {href ? (
            <a href={href} className="frog-featured__target">
              {title}
            </a>
          ) : onSelect ? (
            <button
              type="button"
              className="frog-featured__target"
              onClick={onSelect}
            >
              {title}
            </button>
          ) : (
            title
          )}
        </Title>
        {children}
      </div>
    </article>
  );
}
