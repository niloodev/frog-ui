import { FrogMark } from "@niloodev/frog-ui";
import { StrictMode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { prerender } from "react-dom/static";

import { App } from "./App";
import { CATALOG } from "./catalog";
import { RELEASES } from "./changelog";
import { SOURCE } from "./components/SiteBar";
import { headOf, pagePaths, SITE } from "./head";
import { AppearanceProvider } from "./hooks/useAppearance";
import { setServerPath } from "./hooks/useRoute";

export { CATALOG, headOf, pagePaths, RELEASES, SITE, SOURCE };

/** The frog alone, for the icon of the site. */
export const frogMarkup = () => renderToStaticMarkup(<FrogMark size={64} />);

/** The markup of one page, drawn at build time so the HTML is never empty. */
export async function render(path: string) {
  setServerPath(path);
  const { prelude } = await prerender(
    <StrictMode>
      <AppearanceProvider>
        <App />
      </AppearanceProvider>
    </StrictMode>,
  );
  return new Response(prelude).text();
}
