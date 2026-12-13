import { Button, CodeBlock, CountUp, FrogMark, Text } from "@niloodev/frog-ui";

import { CATALOG } from "../../catalog";
import { useAppearance } from "../../hooks/useAppearance";
import { useFrogGaze } from "../../hooks/useFrogGaze";
import { LATEST } from "../../changelog";
import sizes from "../../sizes.json";
import { INSTALL } from "../SiteBar";
import { to } from "../../hooks/useRoute";

export function Hero() {
  const { nextPhosphor } = useAppearance();
  const frogRef = useFrogGaze();

  return (
    <section className="show-hero">
      <h1 className="frog-sr-only">frog-ui</h1>
      <div className="show-hero__sign">
        <span aria-hidden="true">FR</span>
        <button
          type="button"
          className="show-hero__frog"
          data-accent="custom"
          aria-label="Change the phosphor"
          onClick={nextPhosphor}
        >
          <FrogMark ref={frogRef} animated size="100%" />
        </button>
        <span aria-hidden="true">G-UI</span>
      </div>

      <div className="show-hero__row">
        <div className="show-hero__copy">
          <Text size="lg" color="strong">
            React components that feel like an old machine you loved: keys that
            sink, lights that glow, and nothing else in your bundle.
          </Text>
          <div className="show-hero__actions">
            <Button href={to("components")} lettering="pixel" size="lg">
              Browse components
            </Button>
            <Button
              href="#screens"
              lettering="pixel"
              size="lg"
              variant="outline"
            >
              See it in use
            </Button>
          </div>
        </div>
        <div className="show-hero__side">
          <CodeBlock
            language="bash"
            title={
              LATEST
                ? `Install v${LATEST.version}`
                : "Install, soon with v0.1.0"
            }
            code={INSTALL}
          />
          <a href={to("changelog")} className="show-part show-hero__news">
            {LATEST
              ? `What is new in v${LATEST.version}`
              : "What is coming in v0.1.0"}
          </a>
          <dl className="show-facts">
            <div>
              <dt>components</dt>
              <dd>
                <CountUp to={CATALOG.length} duration={800} />
              </dd>
            </div>
            <div>
              <dt>dependencies</dt>
              <dd>{sizes.dependencies}</dd>
            </div>
            <div>
              <dt>a single Button</dt>
              <dd>
                {sizes.button}
                <small>KB</small>
              </dd>
            </div>
            <div>
              <dt>everything, gzipped</dt>
              <dd>
                {(sizes.everything + sizes.styles).toFixed(1)}
                <small>KB</small>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
