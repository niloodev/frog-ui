import { Cover } from "@/components/atoms";
import { cx, toneClass, toneStyle } from "@/tools";

import type { PosterCardProps } from "./PosterCard.types";

/** Cover of an item in a collection. Without an image, it draws one from the title. */
export function PosterCard({
  title,
  titleLevel = 3,
  subtitle,
  src,
  art,
  tone,
  color,
  badge,
  corner,
  action,
  footer,
  href,
  onSelect,
  className,
  style,
  ...props
}: PosterCardProps) {
  const Title = `h${titleLevel}` as const;

  const heading = (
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
  );

  return (
    <article
      className={cx(
        "frog-poster",
        toneClass(tone ?? "accent"),
        Boolean(href || onSelect) && "frog-poster--interactive",
        className,
      )}
      data-colored={color ? true : undefined}
      style={toneStyle(color, style)}
      {...props}
    >
      <Cover
        title={title}
        src={src}
        art={art}
        tone={tone ?? "accent"}
        color={color}
        className="frog-poster__cover"
      >
        {badge && <div className="frog-poster__badge">{badge}</div>}
        {corner && (
          <div
            className={cx(
              "frog-poster__corner",
              color && (tone ? toneClass(tone) : "frog-poster__corner--plain"),
            )}
          >
            {corner}
          </div>
        )}
      </Cover>
      <div className="frog-poster__body">
        {action ? (
          <div className="frog-poster__head">
            <div className="frog-poster__name">{heading}</div>
            <div className="frog-poster__action">{action}</div>
          </div>
        ) : (
          heading
        )}
        {subtitle && <div className="frog-poster__subtitle">{subtitle}</div>}
        {footer && <div className="frog-poster__footer">{footer}</div>}
      </div>
    </article>
  );
}
