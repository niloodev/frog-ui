import type { ReactNode } from "react";

import type { DialogProps } from "@/components/molecules";

export interface CommandItem {
  id: string;
  label: string;
  /** Title it goes under. */
  group?: string;
  icon?: ReactNode;
  /** More about it, at the end of the line. */
  note?: ReactNode;
  /** Only shows the keys. Listening to them is yours. */
  shortcut?: readonly string[];
  /** Other words that find it. */
  keywords?: readonly string[];
  /** Goes to an address. Needs to come from a source you trust. */
  href?: string;
  /** Stays out of the list until someone types something that finds it. */
  searchOnly?: boolean;
  onSelect?: () => void;
}

export interface CommandPaletteProps extends Pick<
  DialogProps,
  | "trigger"
  | "open"
  | "defaultOpen"
  | "onOpenChange"
  | "finalFocus"
  | "className"
  | "ref"
> {
  items: readonly CommandItem[];
  /** Opens it along with Ctrl or Command. `null` for none. */
  hotkey?: string | null;
  /** Accessible name. */
  label?: string;
  placeholder?: string;
  /** Shown when nothing is found. A function gets what was typed. */
  emptyLabel?: ReactNode | ((query: string) => ReactNode);
  /** Button that closes it, only on touch screens. */
  closeLabel?: string;
  /** Most lines drawn at once. The rest shows up while typing. */
  limit?: number;
  /** Read and shown when there are more lines than that. */
  moreLabel?: (count: number) => string;
  /** Names of the keys at the bottom. `null` hides them. */
  hints?: { move: string; choose: string; close: string } | null;
}
