import {
  Badge,
  Button,
  CheckIcon,
  CodeBlock,
  FrogMark,
  Heading,
  ProgressBar,
  Text,
} from "@niloodev/frog-ui";
import type { CSSProperties } from "react";

import { PHOSPHORS, useAppearance } from "../../hooks/useAppearance";

export function Themes() {
  const { accent, color, change } = useAppearance();
  const custom = accent === "custom";
  const code = custom
    ? `<html\n  className="frog-root"\n  data-accent="custom"\n  style={{ "--frog-accent": "${color}" }}\n>`
    : `<html className="frog-root" data-accent="${accent}">`;

  return (
    <section className="show-section" aria-labelledby="themes-title">
      <div className="show-section__head">
        <div>
          <Heading id="themes-title" size="lg">
            One attribute, another machine
          </Heading>
          <Text>
            Every shade comes from a single color. Success stays green and
            danger stays red, whatever you pick.
          </Text>
        </div>
      </div>
      <div className="show-themes">
        {PHOSPHORS.map((name) => (
          <div
            key={name}
            className="show-theme"
            data-accent={name}
            data-used={accent === name || undefined}
          >
            <FrogMark size={56} />
            <Badge tone="accent">{name}</Badge>
            <ProgressBar
              aria-label={`${name} sample`}
              size="sm"
              segments={8}
              value={5}
              max={8}
            />
            <Button
              block
              size="sm"
              variant={accent === name ? "secondary" : "outline"}
              icon={accent === name && <CheckIcon />}
              className={accent === name ? "show-theme__used" : undefined}
              aria-pressed={accent === name}
              onClick={() => change({ accent: name })}
            >
              {accent === name ? "In use" : "Use it"}
            </Button>
          </div>
        ))}
        <div
          className="show-theme"
          data-accent="custom"
          data-used={custom || undefined}
          style={{ "--frog-accent": color } as CSSProperties}
        >
          <FrogMark size={56} />
          <Badge tone="accent">yours</Badge>
          <label className="show-theme__pick">
            <span className="frog-sr-only">Your color</span>
            <input
              type="color"
              value={color}
              onChange={(event) =>
                change({ accent: "custom", color: event.target.value })
              }
            />
            <span>{color}</span>
          </label>
          <Button
            block
            size="sm"
            variant={custom ? "secondary" : "outline"}
            icon={custom && <CheckIcon />}
            className={custom ? "show-theme__used" : undefined}
            aria-pressed={custom}
            onClick={() => change({ accent: "custom" })}
          >
            {custom ? "In use" : "Use it"}
          </Button>
        </div>
      </div>
      <CodeBlock title="The whole theme" code={code} />
    </section>
  );
}
