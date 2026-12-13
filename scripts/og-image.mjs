import { chromium } from "@playwright/test";

const SITE = process.argv[2] ?? "http://localhost:5181/";
const OUT = "showcase/public/og.png";

const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(SITE);
  await page.locator(".show-hero").waitFor();
  await page.evaluate(() => {
    const hero = document.querySelector(".show-hero");
    const main = document.querySelector("main");
    main.replaceChildren(hero);
    main.style.cssText =
      "min-height:630px;display:grid;align-content:center;padding:0";
    for (const element of document.querySelectorAll(
      ".show-facts, .show-hero__news, footer, header",
    ))
      if (!element.contains(hero)) element.style.display = "none";
    scrollTo(0, 0);
  });
  await page.waitForTimeout(400);
  await page.screenshot({ path: OUT });
  console.log(`Saved ${OUT} from ${SITE}`);
} finally {
  await browser.close();
}
