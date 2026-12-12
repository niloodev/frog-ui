import type { ElementType } from "react";

import { cx, toneClass } from "@/tools";

import type { CardProps } from "./Card.types";

/** Panel that keeps one subject together. */
export function Card({
  href,
  title,
  titleLevel = 3,
  description,
  icon,
  action,
  footer,
  tone,
  interactive = Boolean(href),
  className,
  children,
  ...props
}: CardProps) {
  const Title = `h${titleLevel}` as const;
  const Root = (href === undefined ? "article" : "a") as ElementType;
  const motion = interactive === true ? "lift" : interactive;

  return (
    <Root
      {...(href !== undefined && { href })}
      className={cx(
        "frog-card",
        tone && toneClass(tone),
        tone && "frog-card--toned",
        motion && "frog-card--interactive",
        motion && `frog-card--${motion}`,
        className,
      )}
      {...props}
    >
      {(title || description || action || icon) && (
        <header className="frog-card__head">
          {icon && (
            <span className="frog-card__icon" aria-hidden="true">
              {icon}
            </span>
          )}
          <div className="frog-card__heading">
            {title && <Title className="frog-card__title">{title}</Title>}
            {description && (
              <p className="frog-card__description">{description}</p>
            )}
          </div>
          {action && <div className="frog-card__action">{action}</div>}
        </header>
      )}
      {children && <div className="frog-card__body">{children}</div>}
      {footer && <footer className="frog-card__footer">{footer}</footer>}
    </Root>
  );
}
