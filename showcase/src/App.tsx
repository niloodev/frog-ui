import {
  AppShell,
  GridBackground,
  Scanlines,
  Toaster,
} from "@niloodev/frog-ui";
import { useEffect, useState } from "react";

import { CATALOG } from "./catalog";
import { SiteActions, SiteBrand } from "./components/SiteBar";
import { SiteFooter } from "./components/SiteFooter";
import { useAppearance } from "./hooks/useAppearance";
import { useRoute, useScrollMemory } from "./hooks/useRoute";
import { CatalogPage, CatalogSidebar } from "./pages/CatalogPage";
import { ChangelogPage } from "./pages/ChangelogPage";
import { HomePage } from "./pages/HomePage";

export function App() {
  const { scanlines } = useAppearance();
  const [page, name] = useRoute();
  const [query, setQuery] = useState("");
  const isCatalog = page === "components";
  const place = [page, name]
    .filter(Boolean)
    .map((part) => `/${part}`)
    .join("");

  useScrollMemory(`${page}/${name}`);
  useEffect(() => {
    const titles: Record<string, string> = {
      components: `${CATALOG.find(({ id }) => id === name)?.name ?? "Components"}, frog-ui`,
      changelog: "Changelog, frog-ui",
    };
    document.title = titles[page ?? ""] ?? "frog-ui";
  }, [page, name]);

  return (
    <>
      <GridBackground
        fixed
        interactive
        drift
        fade
        style={{ opacity: page ? 0.55 : 1 }}
      />
      <AppShell
        className="show-shell"
        brand={<SiteBrand />}
        title={`frog@ui: ~${place}`}
        actions={<SiteActions path={place.slice(1) || "home"} />}
        sidebar={
          isCatalog && (
            <CatalogSidebar
              name={name}
              query={query}
              onQueryChange={setQuery}
            />
          )
        }
        menuLabel="All the parts"
        footer={<SiteFooter />}
      >
        {isCatalog ? (
          <CatalogPage name={name} query={query} onQueryChange={setQuery} />
        ) : page === "changelog" ? (
          <ChangelogPage version={name} />
        ) : (
          <HomePage />
        )}
      </AppShell>
      <Toaster />
      {scanlines && <Scanlines fixed vignette />}
    </>
  );
}
