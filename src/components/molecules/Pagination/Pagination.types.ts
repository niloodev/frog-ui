import type { HTMLAttributes, Ref } from "react";

export interface PaginationProps extends HTMLAttributes<HTMLElement> {
  /** How many pages there are. */
  count: number;
  /** Starts at 1. */
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  /** Turns the numbers into links. Needs to give addresses you trust. */
  hrefOf?: (page: number) => string;
  /** Numbers on each side of this page. */
  siblings?: number;
  /** Accessible name. */
  label?: string;
  previousLabel?: string;
  nextLabel?: string;
  pageLabel?: (page: number) => string;
  /** Read aloud when the page changes. */
  placeLabel?: (page: number, count: number) => string;
  ref?: Ref<HTMLElement>;
}
