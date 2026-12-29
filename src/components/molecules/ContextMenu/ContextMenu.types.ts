import type { HTMLAttributes, Ref } from "react";

import type { MenuEntry } from "@/components/molecules/DropdownMenu";

export interface ContextMenuProps extends HTMLAttributes<HTMLDivElement> {
  /** The entries, menus beside included (`{ type: "submenu", label, items }`), or a function that gives the ones of the element under the pointer. With `null` or none, no menu of ours opens there. It runs on each render while open, so keep it pure, and give the rows of a live list a stable `key`. */
  items:
    | readonly MenuEntry[]
    | ((target: Element) => readonly MenuEntry[] | null | undefined);
  /** Accessible name of the menu, such as "Save file", or a function of the same element. */
  label: string | ((target: Element) => string);
  disabled?: boolean;
  ref?: Ref<HTMLDivElement>;
}
