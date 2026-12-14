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

  it("text on an own color stays at 4.5:1 on both sides of the switch", () => {
    const source = readFileSync(join(STYLES, "tokens/accents.css"), "utf8");
    const [, floor, switchAt] =
      /clamp\(([\d.]+), \(([\d.]+) - y\) \* 1000, 1\)/.exec(source) ?? [];
    const ratio = (one: number, two: number) =>
      (Math.max(one, two) + 0.05) / (Math.min(one, two) + 0.05);

    expect(Number(floor)).toBe(0);
    for (let y = 0; y <= 1; y += 0.001) {
      const isRamp = y > Number(switchAt) - 0.001 && y < Number(switchAt);
      if (isRamp) continue;
      const on = y < Number(switchAt) ? 1 : Number(floor);
      expect(ratio(y, on), `luminance ${y.toFixed(3)}`).toBeGreaterThanOrEqual(
        4.5,
      );
    }
  });

  it("the base of a key is only drawn, so every control lines up by its face", () => {
    for (const unit of [
      "atoms/Button/Button",
      "atoms/IconButton/IconButton",
      "atoms/Select/Select",
    ]) {
      const sheet = readFileSync(
        join(COMPONENTS, `${unit}.styles.css`),
        "utf8",
      );
      expect(sheet, unit).not.toMatch(/(margin|margin-bottom):[^;]*key-depth/);
    }
  });

  it("empty rating stars are drawn with the 3:1 control border", () => {
    const rating = readFileSync(
      join(COMPONENTS, "atoms/Rating/Rating.styles.css"),
      "utf8",
    );

    expect(rating).toMatch(
      /\.frog-rating__empty \{\s*fill: var\(--frog-border-control\)/,
    );
  });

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
