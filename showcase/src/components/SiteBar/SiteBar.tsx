import { IconButton, Link, Logo, PaletteIcon } from "@niloodev/frog-ui";

import { useAppearance } from "../../hooks/useAppearance";
import { SOURCE } from "./SiteBar.constants";
import { SiteSearch } from "./SiteSearch";
import { Tubes } from "./Tubes";
import { to } from "../../hooks/useRoute";

export function SiteBrand() {
  return (
    <a href={to("")} className="show-brand" aria-label="frog-ui, home">
      <Logo name="FROG-UI" size="sm" cursor={false} />
    </a>
  );
}

export function SiteActions({ path }: { path: string }) {
  const { accent } = useAppearance();

  return (
    <>
      <SiteSearch here={path} />
      <nav aria-label="Site" className="show-links">
        <Link
          href={to("components")}
          variant="quiet"
          lettering="pixel"
          aria-current={path.startsWith("components") ? "page" : undefined}
        >
          Components
        </Link>
        <Link
          href={to("changelog")}
          variant="quiet"
          lettering="pixel"
          className="show-links__wide"
          aria-current={path.startsWith("changelog") ? "page" : undefined}
        >
          Changelog
        </Link>
        <Link
          href={SOURCE}
          variant="quiet"
          lettering="pixel"
          className="show-links__wide"
        >
          GitHub
        </Link>
      </nav>
      <IconButton
        label="Change the phosphor of the page"
        icon={<PaletteIcon />}
        variant="outline"
        size="sm"
        className="show-paint"
        popoverTarget="show-paint"
      />
      <div id="show-paint" popover="auto" className="show-paint__box">
        <p className="show-paint__name">
          Phosphor: {accent === "custom" ? "yours" : accent}
        </p>
        <Tubes name="pocket-phosphor" />
      </div>
      <div className="show-links__wide">
        <Tubes name="phosphor" />
      </div>
    </>
  );
}
