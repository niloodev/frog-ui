import { cx, initialsOf, toneClass } from "@/tools";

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
  tone = "accent",
  action,
  className,
  children,
  ...props
}: FeaturedCardProps) {
  const Title = `h${titleLevel}` as const;

  return (
    <article
      className={cx("frog-featured", toneClass(tone), className)}
      {...props}
    >
      <span
        className={art ? "frog-featured__art" : "frog-featured__initials"}
        aria-hidden="true"
      >
        {art ?? initialsOf(title)}
      </span>
      {src && <img src={src} alt="" className="frog-featured__image" />}
      <div className="frog-featured__head">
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
        <Title className="frog-featured__title">{title}</Title>
        {children}
      </div>
    </article>
  );
}
