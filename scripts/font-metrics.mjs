import { writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";

import { chromium } from "@playwright/test";

const FONTS = resolve("src/styles/fonts");
const STAND_INS = {
  "": {
    locals: ["Courier New", "CourierNewPSMT", "Liberation Mono", "Cousine"],
    width: 0.6,
  },
  " DejaVu": { locals: ["DejaVu Sans Mono"] },
};
const FACES = [
  {
    family: "Frog Mono Fallback",
    file: "jetbrains-mono-latin-wght-normal",
    weight: "100 900",
    text: "The quick brown fox jumps over the lazy dog 0123456789",
  },
  {
    family: "Frog Pixel Fallback",
    file: "vt323-latin-400-normal",
    weight: "100 900",
    text: "The quick brown fox jumps over the lazy dog 0123456789",
  },
  {
    family: "Frog Label Fallback",
    file: "silkscreen-latin-400-normal",
    weight: "100 599",
    text: "COMPONENTSCHANGELOGGITHUBBROWSESEEITINUSEFROGUIWATCHINGNOWAVERAGERATING",
  },
  {
    family: "Frog Label Fallback",
    file: "silkscreen-latin-700-normal",
    weight: "600 900",
    text: "COMPONENTSCHANGELOGGITHUBBROWSESEEITINUSEFROGUIWATCHINGNOWAVERAGERATING",
  },
];

const page = join(tmpdir(), "frog-font-metrics.html");
writeFileSync(
  page,
  `<style>${FACES.map((face, index) => `@font-face{font-family:F${index};src:url("file://${FONTS}/${face.file}.woff2")}`).join("")}</style>`,
);

const browser = await chromium.launch();
try {
  const tab = await browser.newPage();
  await tab.goto(`file://${page}`);
  const measured = await tab.evaluate(
    async ({ faces }) => {
      const canvas = document.createElement("canvas").getContext("2d");
      const measure = (font, text) => {
        canvas.font = `100px ${font}`;
        const metrics = canvas.measureText(text);
        return {
          width: metrics.width / text.length / 100,
          ascent: metrics.fontBoundingBoxAscent / 100,
          descent: metrics.fontBoundingBoxDescent / 100,
        };
      };
      await Promise.all(
        faces.map((_, index) => document.fonts.load(`100px F${index}`)),
      );
      return {
        faces: faces.map((face, index) => measure(`F${index}`, face.text)),
        dejaVu: faces.map(
          (face) => measure('"DejaVu Sans Mono"', face.text).width,
        ),
      };
    },
    { faces: FACES },
  );

  const percent = (value) => `${Number((value * 100).toFixed(2))}%`;
  for (const [index, face] of FACES.entries()) {
    const web = measured.faces[index];
    for (const [suffix, standIn] of Object.entries(STAND_INS)) {
      const size = web.width / (standIn.width ?? measured.dejaVu[index]);
      console.log(`@font-face {
  font-family: "${face.family}${suffix}";
  font-style: normal;
  font-weight: ${face.weight};
  src: ${standIn.locals.map((name) => `local("${name}")`).join(", ")};
  size-adjust: ${percent(size)};
  ascent-override: ${percent(web.ascent / size)};
  descent-override: ${percent(web.descent / size)};
  line-gap-override: 0%;
}
`);
    }
  }
} finally {
  await browser.close();
}
