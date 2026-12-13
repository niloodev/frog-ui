// @vitest-environment node
import { readdirSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";

import { describe, expect, it } from "vitest";

import { contrast, mix, readTokens } from "./styles.utils";

const STYLES = join(import.meta.dirname);
const COMPONENTS = join(STYLES, "../components");

const tokens = readTokens(
  ["palette", "semantic"].map((file) =>
    readFileSync(join(STYLES, `tokens/${file}.css`), "utf8"),
  ),
);
const color = (name: string) => tokens(`--frog-${name}`);

const SURFACES = [
  "surface-sunken",
  "surface-app",
  "surface-card",
  "surface-raised",
  "surface-well",
];
const ACCENTS = ["green", "azure", "amber", "cyan", "magenta", "red"];

it("folds the sidebar at the same width in the code and in the styles", () => {
  const read = (file: string) =>
    readFileSync(join(COMPONENTS, "organisms/AppShell", file), "utf8");
  const wide = /"(\(width >= \w+\))"/.exec(read("AppShell.hook.ts"))?.[1];

  expect(wide).toBeDefined();
  expect(read("AppShell.styles.css")).toContain(`@media ${wide} {`);
});

describe("contrast (WCAG 2.2 AA)", () => {
  it.each(
    ["text-strong", "text-body", "text-dim"].flatMap((text) =>
      SURFACES.map((surface) => [text, surface] as const),
    ),
  )("%s on %s is at least 4.5:1", (text, surface) => {
    expect(contrast(color(text), color(surface))).toBeGreaterThanOrEqual(4.5);
  });

  it.each(
    ACCENTS.flatMap((accent) =>
      SURFACES.slice(0, 4).map((surface) => [accent, surface] as const),
    ),
  )("%s as text on %s is at least 4.5:1", (accent, surface) => {
    expect(contrast(color(accent), color(surface))).toBeGreaterThanOrEqual(4.5);
  });

  it.each(ACCENTS)("text on a solid %s fill is at least 4.5:1", (accent) => {
    expect(
      contrast(color(`${accent}-on`), color(accent)),
    ).toBeGreaterThanOrEqual(4.5);
  });

  it.each(ACCENTS)(
    "%s text on its own tinted fill is at least 4.5:1",
    (accent) => {
      const fill = mix(color(accent), color("surface-card"), 0.12);

      expect(contrast(color(accent), fill)).toBeGreaterThanOrEqual(4.5);
    },
  );

  it.each(SURFACES.slice(0, 4))(
    "control borders on %s are at least 3:1",
    (surface) => {
      expect(
        contrast(color("border-control"), color(surface)),
      ).toBeGreaterThanOrEqual(3);
    },
  );
});

describe("component styles", () => {
  it("every unit stylesheet is listed in components.css", () => {
    const listed = [
      ...readFileSync(join(STYLES, "components.css"), "utf8").matchAll(
        /@import "\.\.\/components\/([^"]+)"/g,
      ),
    ].map((match) => match[1]);
    const existing = readdirSync(COMPONENTS, { recursive: true })
      .map(String)
      .filter((file) => file.endsWith(".styles.css"));

    expect(listed.toSorted()).toEqual(existing.toSorted());
    expect(new Set(listed.map((file) => basename(file!))).size).toBe(
      listed.length,
    );
  });

  it("every class the showcase borrows still exists", () => {
    const read = (folder: string, ending: string) =>
      readdirSync(folder, { recursive: true })
        .map(String)
        .filter((file) => file.endsWith(ending))
        .map((file) => readFileSync(join(folder, file), "utf8"))
        .join("\n");
    const known = read("src", ".css");
    const borrowed = new Set(
      read("showcase/src", ".tsx").match(
        /(?<=["\s])frog-(?!ui)[a-z]+(__|--)?[a-z-]+(?=["\s])/g,
      ),
    );

    expect(borrowed.size).toBeGreaterThan(20);
    expect([...borrowed].filter((name) => !known.includes(`.${name}`))).toEqual(
      [],
    );
  });
});
