"use client";

import { useId } from "react";

import { cx, toneClass } from "@/tools";

import type { NavListProps } from "./NavList.types";

/** Places to go, in groups. The active one is lit. */
export function NavList({
  label,
  sections,
  activeId,
  onSelect,
  className,
  ...props
}: NavListProps) {
  const id = useId();

  return (
    <nav aria-label={label} className={cx("frog-nav", className)} {...props}>
      {sections.map((section, index) => (
        <div key={section.label ?? index} className="frog-nav__section">
          {section.label && (
            <div className="frog-nav__label">
              <span id={`${id}-${index}`}>{section.label}</span>
              {section.count !== undefined && (
                <span className="frog-nav__total">{section.count}</span>
              )}
            </div>
          )}
          <ul
            className="frog-nav__items"
            aria-labelledby={section.label ? `${id}-${index}` : undefined}
          >
            {section.items.map((item) => {
              const shared = {
                className: "frog-nav__item",
                "aria-current":
                  item.id === activeId ? ("page" as const) : undefined,
                onClick: () => onSelect?.(item.id),
              };
              const content = (
                <>
                  {item.icon && (
                    <span
                      className={cx(
                        "frog-nav__icon",
                        item.tone && toneClass(item.tone),
                      )}
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                  )}
                  <span className="frog-nav__text">{item.label}</span>
                  {item.count !== undefined && (
                    <span className="frog-nav__count">{item.count}</span>
                  )}
                </>
              );

              return (
                <li key={item.id}>
                  {item.href ? (
                    <a href={item.href} {...shared}>
                      {content}
                    </a>
                  ) : (
                    <button type="button" {...shared}>
                      {content}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
