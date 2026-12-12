import type { HTMLAttributes, Ref } from "react";

import type { MenuEntry } from "@/components/molecules/DropdownMenu";

export interface ContextMenuProps extends HTMLAttributes<HTMLDivElement> {
  items: readonly MenuEntry[];
  /** Accessible name of the menu, such as "Save file". */
  label: string;
  disabled?: boolean;
  ref?: Ref<HTMLDivElement>;
}
