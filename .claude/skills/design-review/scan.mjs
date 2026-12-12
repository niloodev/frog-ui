import { spawnSync } from "node:child_process";
import { existsSync, globSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";

import { chromium } from "@playwright/test";

const SITE = "http://localhost:5180/";
const VIEWPORTS = ["1280x800", "390x844"];
const PAGES = ["", "#/components"];

const launcher = [
  process.env.IMPECCABLE,
  join(homedir(), ".claude", "skills", "impeccable", "scripts", "impeccable"),
].find((path) => path && existsSync(path));

if (!launcher) {
  console.log("Impeccable is not installed on this machine: scan skipped.");
  process.exit(0);
}

const full = chromium.executablePath();
const browsers = dirname(dirname(dirname(full)));
const browser = [
  full,
  ...globSync(
    join(browsers, "chromium_headless_shell-*", "*", "chrome-headless-shell"),
  )
    .toSorted()
    .toReversed(),
].find((path) => existsSync(path));

const detect = (...args) => {
  const { stdout, stderr, status } = spawnSync(
    launcher,
    ["detect", "--json", ...args],
    {
      encoding: "utf8",
      env: { IMPECCABLE_BROWSER: browser, ...process.env },
    },
  );
  if (status !== 0 && status !== 2) {
    throw new Error(stderr.trim() || `detect ended with ${status}`);
  }
  return JSON.parse(stdout);
};

const asked = process.argv.slice(2);
const urls = asked.length > 0 ? asked : PAGES.map((page) => `${SITE}${page}`);
const seen = new Map();
const add = (where, findings) => {
  for (const { antipattern, severity, snippet, file } of findings) {
    const key = `${antipattern}|${snippet}`;
    const places = seen.get(key)?.places ?? new Set();
    places.add(where ?? file);
    seen.set(key, { rule: antipattern, severity, snippet, places });
  }
};

add("source", detect("src", "showcase/src"));
for (const url of urls) {
  for (const viewport of VIEWPORTS) {
    add(`${url} ${viewport}`, detect(url, "--viewport", viewport));
  }
}

console.log(
  `Scanned: src, showcase/src and ${urls.length} pages at ${VIEWPORTS.join(" and ")}.`,
);
for (const { rule, severity, snippet, places } of seen.values()) {
  console.log(`\n[${severity}] ${rule}\n  ${snippet}`);
  for (const place of places) console.log(`  in ${place}`);
}
console.log(`\n${seen.size} findings.`);
