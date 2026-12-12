import type { HTMLAttributes, ReactNode, Ref } from "react";

import type { SlotElement } from "@/tools";

export interface MenuItem {
  type?: "item";
  label: string;
  icon?: ReactNode;
  /** Only shows the keys. Listening to them is yours. */
  shortcut?: string;
  /** Red, for what cannot be undone. */
  danger?: boolean;
  disabled?: boolean;
  /** Turns it into a choice that is on or off. The mark takes the place of the icon. */
  checked?: boolean;
  /** Turns it into a link. Needs to come from a source you trust. */
  href?: string;
  onSelect?: () => void;
}

export type MenuEntry =
  | MenuItem
  | { type: "separator" }
  | {
      type: "heading";
      label: string;
      /** Only one of the choices under it can be on. */
      single?: boolean;
    };

export interface DropdownMenuProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
> {
  /** Element that opens it, such as an `IconButton`. */
  trigger: SlotElement;
  items: readonly MenuEntry[];
  /** Accessible name of the menu, such as "Save file". */
  label: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  side?: "top" | "bottom";
  align?: "start" | "center" | "end";
  ref?: Ref<HTMLDivElement>;
}
