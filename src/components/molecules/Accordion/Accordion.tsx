"use client";

import { ChevronDownIcon } from "@/components/atoms";
import { cx } from "@/tools";

import { useAccordion } from "./Accordion.hook";
import type { AccordionProps } from "./Accordion.types";

/** Titles that open what is under them. Searching the page opens the right one. */
export function Accordion({
  items,
  value,
  defaultValue,
  onValueChange,
  single = false,
  titleLevel = 3,
  className,
  ref,
  ...props
}: AccordionProps) {
  const { rootRef, isOpen, setItem, followBrowser } = useAccordion({
    items,
    ref,
    value,
    defaultValue,
    onValueChange,
    single,
  });
  const Title = `h${titleLevel}` as const;

  return (
    <div ref={rootRef} className={cx("frog-accordion", className)} {...props}>
      {items.map((item) => {
        const { id, title, content, icon, disabled } = item;
        return (
          <details
            key={id}
            open={isOpen(id)}
            className="frog-accordion__item"
            onToggle={(event) => followBrowser(item, event.currentTarget.open)}
          >
            <summary
              aria-disabled={disabled || undefined}
              tabIndex={disabled ? -1 : undefined}
              className="frog-accordion__summary"
              onClick={(event) => {
                event.preventDefault();
                if (!disabled) setItem(id, !isOpen(id));
              }}
            >
              {icon && (
                <span className="frog-accordion__icon" aria-hidden="true">
                  {icon}
                </span>
              )}
              <Title className="frog-accordion__title">{title}</Title>
              <ChevronDownIcon className="frog-accordion__chevron" />
            </summary>
            <div className="frog-accordion__content">{content}</div>
          </details>
        );
      })}
    </div>
  );
}
