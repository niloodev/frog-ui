import {
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";

const OUT = "showcase/dist";
const SERVER = "showcase/dist-ssr/entry-server.js";

const {
  CATALOG,
  RELEASES,
  SITE,
  SOURCE,
  frogMarkup,
  headOf,
  pagePaths,
  render,
} = await import(pathToFileURL(SERVER).href);
/** The fonts seen first, asked for before the CSS finds them. */
const preloads = readdirSync(join(OUT, "assets"))
  .filter((file) =>
    /^(jetbrains-mono-latin-wght-normal|vt323-latin-400-normal|silkscreen-latin-400-normal)-.*\.woff2$/.test(
      file,
    ),
  )
  .map(
    (file) =>
      `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin />`,
  );
if (preloads.length !== 3)
  throw new Error(`Expected 3 fonts to preload, found ${preloads.length}`);
const template = readFileSync(join(OUT, "index.html"), "utf8").replace(
  "<title>",
  `${preloads.join("\n    ")}\n    <title>`,
);
const latest = RELEASES.find(({ version }) => version !== "Unreleased");
const pkg = JSON.parse(readFileSync("package.json", "utf8"));
const [, authorName, authorUrl] = /^(.+?) \((.+)\)$/.exec(pkg.author) ?? [];
// The author is the same person the portfolio describes in full: the same @id ties the two sites to one entity.
const author = {
  "@type": "Person",
  "@id": `${authorUrl}/#person`,
  name: authorName ?? pkg.author,
  alternateName: "niloodev",
  url: authorUrl,
  sameAs: ["https://github.com/niloodev", "https://www.npmjs.com/~niloodev"],
};

const escape = (text) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const json = (data) => JSON.stringify(data).replaceAll("<", "\\u003c");
const url = (path) => `${SITE}${path}${path ? "/" : ""}`;

function structuredData(path, head) {
  const graph = [];
  if (path === "") {
    graph.push(
      { "@type": "WebSite", "@id": `${SITE}#site`, name: "frog-ui", url: SITE },
      {
        "@type": "SoftwareSourceCode",
        name: "frog-ui",
        description: pkg.description,
        url: SITE,
        codeRepository: SOURCE,
        programmingLanguage: ["TypeScript", "React"],
        runtimePlatform: "React 19",
        license: "https://opensource.org/licenses/MIT",
        version: pkg.version,
        author,
      },
    );
  }
  if (head.trail)
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [{ name: "frog-ui", path: "" }, ...head.trail].map(
        (step, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: step.name,
          item: url(step.path),
        }),
      ),
    });
  return graph.length
    ? `<script type="application/ld+json">${json({ "@context": "https://schema.org", "@graph": graph })}</script>`
    : "";
}

function page(path, html, head) {
  const tags = [
    `<link rel="canonical" href="${url(head.canonical)}" />`,
    head.isHidden ? `<meta name="robots" content="noindex" />` : "",
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${escape(head.title)}" />`,
    `<meta property="og:description" content="${escape(head.description)}" />`,
    `<meta property="og:url" content="${url(head.canonical)}" />`,
    `<meta property="og:image" content="${SITE}og.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="frog-ui: a pixel frog and the name, glowing green on a dark terminal" />`,
    `<meta name="twitter:image" content="${SITE}og.png" />`,
    `<meta name="twitter:title" content="${escape(head.title)}" />`,
    `<meta name="twitter:description" content="${escape(head.description)}" />`,
    structuredData(path, head),
  ].filter(Boolean);
  const filled = template
    .replace(/<title>[^<]*<\/title>/, `<title>${escape(head.title)}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${escape(head.description)}" />`,
    )
    .replace("</head>", `    ${tags.join("\n    ")}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  if (filled === template) throw new Error(`Nothing was filled for "${path}"`);
  return filled;
}

for (const path of pagePaths()) {
  const parts = path.split("/").filter(Boolean);
  const file = join(OUT, ...parts, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, page(path, await render(path), headOf(parts)));
}
writeFileSync(
  join(OUT, "404.html"),
  page("404", await render("404"), headOf(["404"])),
);

const listed = pagePaths().filter(
  (path) => !headOf(path.split("/")).isHidden && !path.startsWith("changelog/"),
);
writeFileSync(
  join(OUT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${listed.map((path) => `  <url><loc>${url(path)}</loc>${latest?.date ? `<lastmod>${latest.date}</lastmod>` : ""}</url>`).join("\n")}
</urlset>
`,
);

writeFileSync(
  join(OUT, "llms.txt"),
  `# frog-ui

> ${pkg.description} Built with React 19, TypeScript and plain CSS in cascade layers.

Install with \`npm install @niloodev/frog-ui\`, then import \`@niloodev/frog-ui/styles.css\` once.

## Docs

- [Guide for AI agents (HANDBOOK)](${SOURCE}/blob/main/HANDBOOK.md): setup, contract, pitfalls
- [Changelog](${url("changelog")}): what each version brought
- [Storybook](${SITE}storybook/): every state of every component
- [Source](${SOURCE})

## Components

${CATALOG.map(({ id, name, summary }) => `- [${name}](${url(`components/${id}`)}): ${summary}`).join("\n")}
`,
);

const GREEN = [0x4e, 0xe9, 0x8a];
const mix = (color, other, share) =>
  `#${color
    .map((part, index) =>
      Math.round(part * share + other[index] * (1 - share))
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
const BLACK = [0x07, 0x08, 0x0a];
const fills = {
  light: mix(GREEN, [255, 255, 255], 0.78),
  body: mix(GREEN, GREEN, 1),
  lids: mix(GREEN, GREEN, 1),
  shade: mix(GREEN, BLACK, 0.78),
  ink: mix(GREEN, BLACK, 0.48),
  eyes: "#e8ecf1",
  pupils: "#07080a",
};
const style = Object.entries(fills)
  .map(([part, fill]) => `.frog-mark__${part}{fill:${fill}}`)
  .join("");
writeFileSync(
  join(OUT, "favicon.svg"),
  frogMarkup().replace(
    /^<svg([^>]*)>/,
    `<svg$1 xmlns="http://www.w3.org/2000/svg"><style>${style}</style>`,
  ),
);

writeFileSync(
  join(OUT, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`,
);

rmSync("showcase/dist-ssr", { recursive: true, force: true });
console.log(
  `Drew ${pagePaths().length} pages, 404.html, robots.txt, sitemap.xml (${listed.length} URLs) and llms.txt.`,
);
