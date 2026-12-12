import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";

import { chromium } from "@playwright/test";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    out: { type: "string" },
    width: { type: "string", default: "1280" },
    height: { type: "string", default: "800" },
    accent: { type: "string" },
    scale: { type: "string", default: "1" },
    still: { type: "boolean", default: false },
    viewport: { type: "boolean", default: false },
    clip: { type: "string" },
    hover: { type: "string" },
    click: { type: "string", multiple: true, default: [] },
    tab: { type: "string", default: "0" },
    wait: { type: "string", default: "900" },
  },
});

if (!values.out || positionals.length === 0) {
  console.error(`Usage: node scripts/capture.mjs --out <folder> [options] <url...>

  --width 390 --height 844   window size (several widths: --width 390,768,1280)
  --accent azure             accent set on the page
  --viewport                 only what fits in the window, not the whole page
  --clip ".frog-card"        only the first element that matches
  --click "text=Games"       clicks before the picture (repeatable)
  --hover ".frog-button"     hovers before the picture
  --tab 5                    presses Tab that many times, to see the focus
  --still                    reduced motion
  --scale 2                  sharper pixels, to look at details`);
  process.exit(1);
}

mkdirSync(values.out, { recursive: true });
const browser = await chromium.launch();

for (const width of values.width.split(",")) {
  const page = await browser.newPage({
    viewport: { width: Number(width), height: Number(values.height) },
    deviceScaleFactor: Number(values.scale),
    reducedMotion: values.still ? "reduce" : "no-preference",
  });
  page.on("pageerror", (error) => console.log(`page error: ${error.message}`));

  for (const [index, url] of positionals.entries()) {
    await page.goto(url);
    if (values.accent) {
      await page.evaluate((accent) => {
        for (const element of document.querySelectorAll(
          ":root, .frog-root, .frog-story",
        )) {
          element.dataset.accent = accent;
        }
      }, values.accent);
    }
    for (const selector of values.click) {
      await page.locator(selector).first().click({ force: true });
    }
    for (let step = 0; step < Number(values.tab); step++) {
      await page.keyboard.press("Tab");
    }
    if (values.hover) await page.locator(values.hover).first().hover();
    if (!values.viewport && !values.clip) {
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 500) {
          window.scrollTo({ top: y, behavior: "instant" });
          await new Promise((resolve) => setTimeout(resolve, 120));
        }
        window.scrollTo({ top: 0, behavior: "instant" });
      });
    }
    await page.waitForTimeout(Number(values.wait));

    const name = url
      .replace(/^https?:\/\//, "")
      .replace(/[^\w-]+/g, "_")
      .slice(0, 80);
    const path = join(values.out, `${index + 1}-${name}-${width}.png`);
    if (values.clip) {
      await page.locator(values.clip).first().screenshot({ path });
    } else {
      await page.screenshot({ path, fullPage: !values.viewport });
    }
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    console.log(`${path}${overflow > 0 ? ` (overflows ${overflow}px)` : ""}`);
  }
  await page.close();
}

await browser.close();
