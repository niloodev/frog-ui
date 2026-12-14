import { cx, initialsOf, toneClass, toneStyle } from "@/tools";

import type { PosterCardProps } from "./PosterCard.types";

/** Cover of an item in a collection. Without an image, it draws one from the title. */
export function PosterCard({
  title,
  titleLevel = 3,
  subtitle,
  src,
  art,
  tone = "accent",
  color,
  badge,
  corner,
  footer,
  href,
  onSelect,
  className,
  style,
  ...props
}: PosterCardProps) {
  const Title = `h${titleLevel}` as const;

  return (
    <article
      className={cx(
        "frog-poster",
        toneClass(tone),
        Boolean(href || onSelect) && "frog-poster--interactive",
        className,
      )}
      data-colored={color ? true : undefined}
      style={toneStyle(color, style)}
      {...props}
    >
      <div className="frog-poster__cover">
        <span
          className={art ? "frog-poster__art" : "frog-poster__initials"}
          aria-hidden="true"
        >
          {art ?? initialsOf(title)}
        </span>
        {src && <img src={src} alt="" className="frog-poster__image" />}
        {badge && <div className="frog-poster__badge">{badge}</div>}
        {corner && <div className="frog-poster__corner">{corner}</div>}
      </div>
      <div className="frog-poster__body">
        <Title className="frog-poster__title" title={title}>
          {href ? (
            <a href={href} className="frog-poster__target">
              {title}
            </a>
          ) : onSelect ? (
            <button
              type="button"
              className="frog-poster__target"
              onClick={onSelect}
            >
              {title}
            </button>
          ) : (
            title
          )}
        </Title>
        {subtitle && <div className="frog-poster__subtitle">{subtitle}</div>}
        {footer && <div className="frog-poster__footer">{footer}</div>}
      </div>
    </article>
  );
}
