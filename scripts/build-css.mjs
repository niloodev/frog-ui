import {
  cpSync,
  globSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { basename, join } from "node:path";

import { bundle, transform } from "lightningcss";

const STYLES = "src/styles";
const DIST = "dist";
const TARGETS = {
  chrome: 123 << 16,
  firefox: 128 << 16,
  safari: (18 << 16) | (0 << 8),
};
const LAYERS =
  "@layer frog.tokens, frog.base, frog.components, frog.utilities;";

const kebab = (name) =>
  name.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

function write(path, source) {
  const { code } = transform({
    filename: path,
    code: Buffer.from(source),
    minify: true,
    targets: TARGETS,
  });
  writeFileSync(join(DIST, path), code);
}

const read = (file) =>
  bundle({ filename: join(STYLES, file), minify: false }).code.toString();

mkdirSync(join(DIST, "css"), { recursive: true });

write("styles.css", read("index.css"));
write(
  "tokens.css",
  `${LAYERS}
@layer frog.tokens {${read("tokens/index.css")}}
@layer frog.base {${read("base.css")}${read("animations.css")}}
@layer frog.utilities {${read("utilities.css")}}`,
);

for (const file of globSync("src/components/**/*.styles.css")) {
  const name = kebab(basename(file, ".styles.css"));
  write(
    `css/${name}.css`,
    `${LAYERS}\n@layer frog.components {${readFileSync(file, "utf8")}}`,
  );
}

cpSync(join(STYLES, "tailwind.css"), join(DIST, "tailwind.css"));
cpSync(join(STYLES, "fonts.css"), join(DIST, "fonts.css"));
cpSync(join(STYLES, "fonts"), join(DIST, "fonts"), { recursive: true });
