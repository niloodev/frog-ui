import { IconButton, Link, Logo, Topbar } from "@niloodev/frog-ui";

import { useAppearance } from "../../hooks/useAppearance";
import { PaletteIcon } from "../icons";
import { Tubes } from "./Tubes";

export const SOURCE = "https://github.com/niloodev/frog-ui";

export function SiteBar({ page }: { page?: string }) {
  const { accent } = useAppearance();

  return (
    <Topbar
      sticky
      title={page ? `frog@ui: ~/${page}` : "frog@ui: ~"}
      brand={
        <a href="#/" className="show-brand" aria-label="frog-ui, home">
          <Logo name="FROG-UI" size="sm" cursor={false} />
        </a>
      }
    >
      <nav aria-label="Site" className="show-links">
        <Link
          href="#/components"
          variant="quiet"
          lettering="pixel"
          aria-current={page?.startsWith("components") ? "page" : undefined}
        >
          Components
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
    </Topbar>
  );
}
