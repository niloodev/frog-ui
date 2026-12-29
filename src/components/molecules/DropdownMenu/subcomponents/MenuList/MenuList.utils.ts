import type {
  MenuEntry,
  MenuItem,
  MenuSubmenu,
} from "../../DropdownMenu.types";

interface MenuGroup {
  /** A line comes before it. */
  line: boolean;
  heading?: string;
  single?: boolean;
  items: { item: MenuItem | MenuSubmenu; index: number }[];
}

/** Splits the entries at each line and heading, so a heading names what is under it. */
export function groupEntries(entries: readonly MenuEntry[]) {
  const groups: MenuGroup[] = [{ line: false, items: [] }];
  entries.forEach((entry, index) => {
    const last = groups.at(-1)!;
    if (entry.type === "separator") groups.push({ line: true, items: [] });
    else if (entry.type === "heading") {
      const { label: heading, single } = entry;
      if (last.items.length === 0 && !last.heading)
        Object.assign(last, { heading, single });
      else groups.push({ line: false, heading, single, items: [] });
    } else last.items.push({ item: entry, index });
  });
  return groups;
}
