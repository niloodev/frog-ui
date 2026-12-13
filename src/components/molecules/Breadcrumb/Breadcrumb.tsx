import { EllipsisIcon, IconButton } from "@/components/atoms";
import { DropdownMenu } from "@/components/molecules/DropdownMenu";
import { cx } from "@/tools";

import type { BreadcrumbItem, BreadcrumbProps } from "./Breadcrumb.types";

/** The way from the top of the site to this page, written like a path. */
export function Breadcrumb({
  items,
  max = 4,
  label = "Breadcrumb",
  moreLabel = "More folders",
  className,
  ...props
}: BreadcrumbProps) {
  const tail = Math.max(1, max - 1);
  const hidden = items.length > max ? items.slice(1, -tail) : [];
  const last = items.length - 1;

  const renderItem = (
    { label: text, href, icon }: BreadcrumbItem,
    at: number,
  ) => {
    const content = (
      <>
        {icon && (
          <span className="frog-breadcrumb__icon" aria-hidden="true">
            {icon}
          </span>
        )}
        {text}
      </>
    );
    return (
      <li
        key={`${at} ${text}`}
        aria-current={at === last ? "page" : undefined}
        className="frog-breadcrumb__item"
      >
        {href && at !== last ? (
          <a href={href} className="frog-breadcrumb__link">
            {content}
          </a>
        ) : (
          <span className="frog-breadcrumb__text">{content}</span>
        )}
      </li>
    );
  };

  return (
    <nav
      aria-label={label}
      className={cx("frog-breadcrumb", className)}
      {...props}
    >
      <ol className="frog-breadcrumb__list">
        {items.slice(0, 1).map((item) => renderItem(item, 0))}
        {hidden.length > 0 && (
          <li className="frog-breadcrumb__item frog-breadcrumb__more">
            <DropdownMenu
              label={moreLabel}
              items={hidden.map((item) => ({
                label: item.label,
                icon: item.icon,
                href: item.href,
                disabled: item.href === undefined,
              }))}
              trigger={
                <IconButton
                  size="sm"
                  label={moreLabel}
                  icon={<EllipsisIcon />}
                />
              }
            />
          </li>
        )}
        {items
          .slice(1 + hidden.length)
          .map((item, index) => renderItem(item, 1 + hidden.length + index))}
      </ol>
    </nav>
  );
}
