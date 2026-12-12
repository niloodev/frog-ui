import { existsSync, globSync, readFileSync } from "node:fs";

import * as library from "@niloodev/frog-ui";

const CLIENT_API =
  /\b(useState|useEffect|useLayoutEffect|useRef|useReducer|useContext|createContext|useSyncExternalStore)\b/;
const problems = [];

for (const file of globSync("dist/**/*.js")) {
  const source = readFileSync(file, "utf8");
  const isClient = /^["']use client["']/.test(source);
  if (CLIENT_API.test(source) && !isClient) {
    problems.push(`${file} uses client hooks without "use client"`);
  }
}

for (const name of ["styles", "tokens", "tailwind", "fonts"]) {
  if (!existsSync(`dist/${name}.css`))
    problems.push(`dist/${name}.css is missing`);
}

const components = Object.keys(library).filter((name) => /^[A-Z]/.test(name));
if (components.length === 0) problems.push("the package exports no components");

if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`Package ok: ${components.length} components load in Node.`);
