import text from "../../../CHANGELOG.md?raw";

import { CATALOG, GROUPS } from "../catalog";

export type Kind =
  "Added" | "Changed" | "Deprecated" | "Removed" | "Fixed" | "Security";

export interface Release {
  /** `Unreleased`, or a version such as `0.1.0`. */
  version: string;
  date?: string;
  groups: { kind: Kind; items: string[] }[];
}

/** What warns first, what pleases last. */
export const ORDER: readonly Kind[] = [
  "Removed",
  "Security",
  "Deprecated",
  "Changed",
  "Added",
  "Fixed",
];

/** Reads the Keep a Changelog format of CHANGELOG.md. Sections it does not know are left out. */
export function readChangelog(source: string): Release[] {
  const releases: Release[] = [];
  let items: string[] | undefined;
  for (const line of source.split("\n")) {
    const release = /^## \[(.+?)\](?: - (\d{4}-\d{2}-\d{2}))?/.exec(line);
    const group = /^### (\w+)/.exec(line);
    const item = /^- (.+)/.exec(line);
    const more = /^ {2,}(\S.*)/.exec(line);
    if (release) {
      releases.push({ version: release[1]!, date: release[2], groups: [] });
      items = undefined;
    } else if (group) {
      const kind = ORDER.find((known) => known === group[1]);
      items = kind && releases.length > 0 ? [] : undefined;
      if (kind && items) releases.at(-1)!.groups.push({ kind, items });
    } else if (item && items) {
      items.push(item[1]!);
    } else if (more && items?.length) {
      items[items.length - 1] += ` ${more[1]}`;
    }
  }
  return releases;
}

export const RELEASES = readChangelog(text);

/** Latest published version, or nothing before the first one. */
export const LATEST = RELEASES.find(({ version }) => version !== "Unreleased");

const PARTS = new Map(CATALOG.map((entry) => [entry.name, entry]));

/** Names in backticks, in the order they show up. */
export const namesIn = (item: string) =>
  [...item.matchAll(/`([A-Z]\w+)`/g)].map(([, name]) => name!);

const addedIn = (release: Release) =>
  release.groups
    .filter(({ kind }) => kind === "Added")
    .flatMap(({ items }) => items);

/** Version that first added a part, if any did. Releases come newest first. */
export function firstAdded(name: string, releases = RELEASES) {
  return releases.findLast((release) =>
    addedIn(release).some((item) => namesIn(item).includes(name)),
  );
}

/** Parts that came out in this release, grouped as the catalog groups them. */
export function newParts(release: Release, releases = RELEASES) {
  const names = new Set(
    addedIn(release)
      .flatMap(namesIn)
      .filter(
        (name) => PARTS.has(name) && firstAdded(name, releases) === release,
      ),
  );
  return GROUPS.map((group) => ({
    group,
    parts: CATALOG.filter(
      (entry) => entry.group === group && names.has(entry.name),
    ),
  })).filter(({ parts }) => parts.length > 0);
}

/** A line that only lists parts, which the grid of new parts already shows. */
export function onlyLists(item: string) {
  const rest = item
    .replaceAll(/`(\w+)`/g, (whole, name: string) =>
      PARTS.has(name) ? "" : whole,
    )
    .replaceAll(/\([^)]*\)/g, "")
    .replace(/^[^:]*:/, "")
    .replaceAll(/,|\band\b|\.|\s/g, "");
  return rest.length === 0;
}

/** First published version: every component came with it, so none is news. */
export const FIRST = RELEASES.findLast(
  ({ version }) => version !== "Unreleased",
);

/** Components that first showed up in the latest published version, after the first one. */
export const NEW_IN_LATEST = new Set(
  LATEST && LATEST !== FIRST
    ? newParts(LATEST).flatMap(({ parts }) => parts.map(({ name }) => name))
    : [],
);
