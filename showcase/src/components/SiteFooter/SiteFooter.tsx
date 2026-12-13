import { Divider, FrogMark, Link, Text } from "@niloodev/frog-ui";

import { SOURCE } from "../SiteBar";
import { to } from "../../hooks/useRoute";

export function SiteFooter() {
  return (
    <div className="show-footer">
      <Divider variant="fade" />
      <div className="show-footer__row">
        <FrogMark size={36} animated />
        <Text size="sm">
          Made by{" "}
          <Link href="https://github.com/niloodev" variant="quiet">
            niloodev
          </Link>
          , with the pieces you see here. MIT license.
        </Text>
        <nav aria-label="Project" className="show-links">
          <Link href={SOURCE} variant="quiet" lettering="pixel">
            GitHub
          </Link>
          <Link href={to("changelog")} variant="quiet" lettering="pixel">
            Changelog
          </Link>
          <Link href={`${SOURCE}/issues`} variant="quiet" lettering="pixel">
            Report a bug
          </Link>
        </nav>
      </div>
    </div>
  );
}
