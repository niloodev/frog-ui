import type { HTMLAttributes, ReactNode, Ref } from "react";

import type { NavListProps } from "@/components/molecules";

/** Content that may change when there is only room for icons. */
export type SidebarSlot = ReactNode | ((collapsed: boolean) => ReactNode);

export interface SidebarProps
  extends
    Pick<NavListProps, "sections" | "activeId" | "onSelect">,
    Omit<HTMLAttributes<HTMLDivElement>, "onSelect" | "children"> {
  /** Accessible name of the navigation. */
  label: string;
  /** Above the places to go, such as a logo or a search. */
  header?: SidebarSlot;
  /** At the bottom, such as a `UserMenu`. */
  footer?: SidebarSlot;
  /** `plain` has no surface of its own, for a page of text. */
  variant?: "panel" | "plain";
  /** Shows a button that leaves only the icons. Every item needs one. */
  collapsible?: boolean;
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  collapseLabel?: string;
  expandLabel?: string;
  ref?: Ref<HTMLDivElement>;
}
