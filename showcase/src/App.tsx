import {
  AppShell,
  GridBackground,
  Scanlines,
  Toaster,
} from "@niloodev/frog-ui";
import { useEffect, useState } from "react";

import { headOf } from "./head";
import { SiteActions, SiteBrand } from "./components/SiteBar";
import { SiteFooter } from "./components/SiteFooter";
import { useAppearance } from "./hooks/useAppearance";
import { useRoute, useScrollMemory } from "./hooks/useRoute";
import { CatalogPage, CatalogSidebar } from "./pages/CatalogPage";
import { ChangelogPage } from "./pages/ChangelogPage";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";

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
    const head = headOf([page ?? "", name ?? ""]);
    document.title = head.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", head.description);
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
        ) : page ? (
          <NotFoundPage />
        ) : (
          <HomePage />
        )}
      </AppShell>
      <Toaster />
      {scanlines && <Scanlines fixed vignette />}
    </>
  );
}
