import type { HTMLAttributes, ReactNode, Ref } from "react";

export interface BreadcrumbItem {
  label: string;
  /** Needs to come from a source you trust. The last item does not need one. */
  href?: string;
  icon?: ReactNode;
}

export interface BreadcrumbProps extends HTMLAttributes<HTMLElement> {
  /** From the top of the site to this page. */
  items: readonly BreadcrumbItem[];
  /** Past this many, the ones in the middle go into a menu. */
  max?: number;
  /** Accessible name. */
  label?: string;
  /** Name of the button that shows the ones in the middle. */
  moreLabel?: string;
  ref?: Ref<HTMLElement>;
}
