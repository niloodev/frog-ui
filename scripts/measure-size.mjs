import { readFileSync, writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";

import { build } from "esbuild";

const KB = 1024;
const pkg = JSON.parse(readFileSync("package.json", "utf8"));

async function bundleSize(source) {
  const { outputFiles } = await build({
    stdin: { contents: source, resolveDir: process.cwd() },
    bundle: true,
    minify: true,
    format: "esm",
    write: false,
    logLevel: "error",
    external: ["react", "react-dom", "react/jsx-runtime"],
  });
  return gzipSync(outputFiles[0].contents).length;
}

const budgets = [
  {
    id: "dependencies",
    name: "Runtime dependencies",
    limit: 0,
    size: Object.keys({ ...pkg.dependencies, ...pkg.optionalDependencies })
      .length,
    unit: "",
  },
  {
    id: "button",
    name: "Button only (JS)",
    limit: 1.5 * KB,
    size: await bundleSize('export { Button } from "./dist/index.js"'),
  },
  {
    id: "everything",
    name: "Every component (JS)",
    limit: 60 * KB,
    size: await bundleSize('export * from "./dist/index.js"'),
  },
  {
    id: "styles",
    name: "styles.css",
    limit: 32 * KB,
    size: gzipSync(readFileSync("dist/styles.css")).length,
  },
];

const show = (value, unit) =>
  unit === "" ? String(value) : `${(value / KB).toFixed(2)} KB`;

writeFileSync(
  "showcase/src/sizes.json",
  `${JSON.stringify(
    Object.fromEntries(
      budgets.map(({ id, size, unit }) => [
        id,
        unit === "" ? size : Number((size / KB).toFixed(1)),
      ]),
    ),
    null,
    2,
  )}\n`,
);

console.table(
  budgets.map(({ name, limit, size, unit }) => ({
    Budget: name,
    Target: show(limit, unit),
    "Measured (gzip)": show(size, unit),
    Result: size <= limit ? "ok" : "OVER",
  })),
);

if (budgets.some(({ size, limit }) => size > limit)) process.exit(1);
