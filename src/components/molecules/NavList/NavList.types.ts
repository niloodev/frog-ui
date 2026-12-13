import type { HTMLAttributes, ReactNode, Ref } from "react";

import type { Tone } from "@/tools";

export interface NavListItem {
  id: string;
  label: string;
  icon?: ReactNode;
  /** Colors the icon while the item is not active. */
  tone?: Tone;
  count?: number;
  /** Makes it a link. Needs to come from a source you trust. Without it, use `onSelect`. */
  href?: string;
}

export interface NavListSection {
  label?: string;
  /** Shown at the end of the label. */
  count?: number;
  items: readonly NavListItem[];
}

export interface NavListProps extends Omit<
  HTMLAttributes<HTMLElement>,
  "onSelect"
> {
  /** Accessible name, such as "Library". */
  label: string;
  sections: readonly NavListSection[];
  activeId?: string;
  onSelect?: (id: string) => void;
  /** Leaves only the icons, with the names and counts on hover. Every item needs one. */
  iconsOnly?: boolean;
  ref?: Ref<HTMLElement>;
}
