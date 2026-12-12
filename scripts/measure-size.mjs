import { readFileSync } from "node:fs";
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
    name: "Runtime dependencies",
    limit: 0,
    size: Object.keys(pkg.dependencies ?? {}).length,
    unit: "",
  },
  {
    name: "Button only (JS)",
    limit: KB,
    size: await bundleSize('export { Button } from "./dist/index.js"'),
  },
  {
    name: "Every component (JS)",
    limit: 45 * KB,
    size: await bundleSize('export * from "./dist/index.js"'),
  },
  {
    name: "styles.css",
    limit: 16 * KB,
    size: gzipSync(readFileSync("dist/styles.css")).length,
  },
];

const show = (value, unit) =>
  unit === "" ? String(value) : `${(value / KB).toFixed(2)} KB`;

console.table(
  budgets.map(({ name, limit, size, unit }) => ({
    Budget: name,
    Target: show(limit, unit),
    "Measured (gzip)": show(size, unit),
    Result: size <= limit ? "ok" : "OVER",
  })),
);

if (budgets.some(({ size, limit }) => size > limit)) process.exit(1);
