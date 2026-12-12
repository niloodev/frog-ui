import { GridBackground, Scanlines, Toaster } from "@niloodev/frog-ui";

import { SiteBar } from "./components/SiteBar";
import { SiteFooter } from "./components/SiteFooter";
import { useAppearance } from "./hooks/useAppearance";
import { useRoute, useScrollMemory } from "./hooks/useRoute";
import { CatalogPage } from "./pages/CatalogPage";
import { HomePage } from "./pages/HomePage";

export function App() {
  const { scanlines } = useAppearance();
  const [page, name] = useRoute();

  useScrollMemory(`${page}/${name}`);

  return (
    <>
      <GridBackground
        fixed
        interactive
        drift
        fade
        style={{ opacity: page ? 0.55 : 1 }}
      />
      <SiteBar page={name ? `${page}/${name}` : page} />
      {page === "components" ? <CatalogPage name={name} /> : <HomePage />}
      <SiteFooter />
      <Toaster />
      {scanlines && <Scanlines fixed vignette />}
    </>
  );
}
