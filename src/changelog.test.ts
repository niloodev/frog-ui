import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import * as library from "@/index";

const text = readFileSync(join(import.meta.dirname, "../CHANGELOG.md"), "utf8");
const KINDS = [
  "Added",
  "Changed",
  "Deprecated",
  "Removed",
  "Fixed",
  "Security",
];

describe("CHANGELOG.md, which the showcase turns into its changelog page", () => {
  const versions = [...text.matchAll(/^## (.+)$/gm)].map(([, title]) => title!);

  it("names each version with its date, newest first, and at most one Unreleased on top", () => {
    versions.forEach((title, index) => {
      if (index === 0 && title === "[Unreleased]") return;
      expect(title).toMatch(/^\[\d+\.\d+\.\d+\] - \d{4}-\d{2}-\d{2}$/);
    });
    const dates = versions.map((title) => / - (\S+)$/.exec(title)?.[1]);
    const published = dates.filter(Boolean);
    expect(published).toEqual(published.toSorted().toReversed());
  });

  it("only uses the sections of Keep a Changelog", () => {
    const kinds = [...text.matchAll(/^### (.+)$/gm)].map(([, kind]) => kind);

    expect(kinds.filter((kind) => !KINDS.includes(kind!))).toEqual([]);
  });

  it("names only parts the package exports, so each one links to its page", () => {
    const names = [...text.matchAll(/`([A-Z][A-Za-z]+)`/g)].map(
      ([, name]) => name!,
    );

    expect(names.filter((name) => !(name in library))).toEqual([]);
  });
});
