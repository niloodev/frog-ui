"use client";

import type { MouseEvent, ReactNode } from "react";

import { ChevronLeftIcon, ChevronRightIcon } from "@/components/atoms";
import { useControllableState } from "@/hooks";
import { cx } from "@/tools";

import type { PaginationProps } from "./Pagination.types";
import { pagesAround } from "./Pagination.utils";

/** Moves through pages of results. In a narrow place, only the arrows and where you are. */
export function Pagination({
  count,
  page,
  defaultPage = 1,
  onPageChange,
  hrefOf,
  siblings = 1,
  label = "Pagination",
  previousLabel = "Previous page",
  nextLabel = "Next page",
  pageLabel = (number) => `Page ${number}`,
  placeLabel = (number, total) => `Page ${number} of ${total}`,
  className,
  ...props
}: PaginationProps) {
  const [asked, setPage] = useControllableState({
    value: page,
    defaultValue: defaultPage,
    onChange: onPageChange,
  });
  const wanted = Math.max(1, Math.trunc(asked) || 1);
  const current = Math.min(wanted, Math.max(0, count));

  const renderKey = (to: number, name: string, content: ReactNode) => {
    const isOff = to < 1 || to > count;
    const common = {
      "aria-label": name,
      "aria-current": to === current ? ("page" as const) : undefined,
      "aria-disabled": isOff || undefined,
      className: "frog-pagination__key",
      onClick: (event: MouseEvent) => {
        const goesElsewhere =
          hrefOf && (event.ctrlKey || event.metaKey || event.shiftKey);
        if (!isOff && !goesElsewhere) setPage(to);
      },
    };
    return hrefOf ? (
      <a
        href={isOff ? undefined : hrefOf(to)}
        role={isOff ? "link" : undefined}
        tabIndex={isOff ? 0 : undefined}
        {...common}
      >
        {content}
      </a>
    ) : (
      <button type="button" {...common}>
        {content}
      </button>
    );
  };

  return (
    <nav
      aria-label={label}
      className={cx("frog-pagination", className)}
      {...props}
    >
      <ul className="frog-pagination__list">
        <li>{renderKey(current - 1, previousLabel, <ChevronLeftIcon />)}</li>
        <li className="frog-pagination__place" aria-hidden="true">
          <b>{current}</b> / {count}
        </li>
        {pagesAround(current, count, siblings).map((number, index) => (
          <li
            key={number || `gap ${index}`}
            className="frog-pagination__number"
          >
            {number === 0 ? (
              <span className="frog-pagination__gap" aria-hidden="true">
                ...
              </span>
            ) : (
              renderKey(number, pageLabel(number), number)
            )}
          </li>
        ))}
        <li>{renderKey(current + 1, nextLabel, <ChevronRightIcon />)}</li>
      </ul>
      <span role="status" className="frog-sr-only">
        {placeLabel(current, count)}
      </span>
    </nav>
  );
}
