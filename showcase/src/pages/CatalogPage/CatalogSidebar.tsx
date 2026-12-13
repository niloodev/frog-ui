import { SearchField, Sidebar, Text } from "@niloodev/frog-ui";
import type { KeyboardEvent } from "react";

import { CATALOG, GROUPS, searchCatalog } from "../../catalog";
import { to } from "../../hooks/useRoute";

interface CatalogSidebarProps {
  name?: string;
  query: string;
  onQueryChange: (query: string) => void;
}

export function CatalogSidebar({
  name,
  query,
  onQueryChange,
}: CatalogSidebarProps) {
  const found = searchCatalog(query);

  const search = (text: string) => {
    onQueryChange(text);
    if (!name) window.scrollTo({ top: 0, behavior: "instant" });
  };

  const openFirst = (event: KeyboardEvent<HTMLInputElement>) => {
    const first = found[0];
    if (event.key !== "Enter" || !query.trim() || !first) return;
    event.currentTarget
      .closest("aside, dialog")
      ?.querySelector<HTMLElement>(`[data-place="${first.id}"]`)
      ?.click();
  };

  const toItems = (entries: typeof found) =>
    entries.map((item) => ({
      id: item.id,
      label: item.name,
      href: to(`components/${item.id}`),
    }));
  const groups = query.trim()
    ? [{ label: "Matches", entries: found }]
    : GROUPS.map((group) => ({
        label: group,
        entries: found.filter((item) => item.group === group),
      }));

  return (
    <Sidebar
      variant="plain"
      label="Components"
      activeId={name ?? "all"}
      header={
        <>
          <SearchField
            aria-label="Search components"
            placeholder="Filter"
            value={query}
            onValueChange={search}
            onKeyDown={openFirst}
          />
          <div role="status">
            {found.length === 0 && (
              <Text size="sm" className="show-nothing">
                Nothing answers to "{query}".
              </Text>
            )}
          </div>
        </>
      }
      sections={[
        {
          items: [
            {
              id: "all",
              label: "All components",
              href: to("components"),
              count: CATALOG.length,
            },
          ],
        },
        ...groups
          .filter(({ entries }) => entries.length > 0)
          .map(({ label, entries }) => ({
            label,
            count: entries.length,
            items: toItems(entries),
          })),
      ]}
    />
  );
}
