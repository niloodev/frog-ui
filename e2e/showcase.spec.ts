import { readdirSync } from "node:fs";

import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

const SHOWCASE = "http://localhost:5181/";
const WIDTHS = [320, 768, 1280];

const unitsOf = (level: string) =>
  readdirSync(`src/components/${level}`, { withFileTypes: true })
    .filter((item) => item.isDirectory())
    .map((item) => item.name);
const COMPONENTS = ["atoms", "molecules", "organisms"].flatMap(unitsOf);

async function expectAccessible(page: Page) {
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(
    violations.map(
      (violation) =>
        `${violation.id} ${violation.nodes.map((node) => node.target).join(" | ")}`,
    ),
  ).toEqual([]);
}

async function expectNoOverflow(page: Page) {
  for (const width of WIDTHS) {
    await page.setViewportSize({ width, height: 800 });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(
      0,
    );
  }
}

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  page.on("pageerror", (error) => {
    throw error;
  });
});

for (const screen of [
  "Library",
  "Monitor",
  "Records",
  "Settings",
  "Portfolio",
]) {
  test(`home with the ${screen} screen is accessible and fits`, async ({
    page,
  }) => {
    await page.goto(SHOWCASE);
    await page.getByRole("radio", { name: screen, exact: true }).check();
    await expect(page.locator("#screens .frog-window")).toBeVisible();

    await expectAccessible(page);
    await expectNoOverflow(page);
  });
}

test("the phosphor of the page follows the picker, the frog and the shell", async ({
  page,
}) => {
  await page.goto(SHOWCASE);
  const root = page.locator("html");

  await page
    .getByRole("group", { name: "Phosphor" })
    .getByRole("radio", { name: "cyan" })
    .check();
  await expect(root).toHaveAttribute("data-accent", "cyan");

  await page.getByRole("button", { name: "Change the phosphor" }).click();
  await expect(root).toHaveAttribute("data-accent", "magenta");

  await page
    .getByRole("textbox", { name: "Pond shell command" })
    .fill("phosphor amber");
  await page.keyboard.press("Enter");
  await expect(root).toHaveAttribute("data-accent", "amber");
});

test("joining a pond explains the mistake and then confirms", async ({
  page,
}) => {
  await page.goto(SHOWCASE);
  const name = page.getByRole("textbox", { name: "Your name" });

  await page.getByRole("button", { name: "Jump in" }).click();
  await expect(name).toHaveAccessibleDescription("Use at least 3 letters");

  await name.fill("Frog");
  await page.getByRole("button", { name: "Jump in" }).click();
  await expect(page.getByText("Welcome, Frog")).toBeVisible();
});

test("the library filters, searches and recovers from no results", async ({
  page,
}) => {
  await page.goto(SHOWCASE);
  const screens = page.locator("#screens");

  await screens.getByRole("button", { name: /^Backlog/ }).click();
  await expect(screens.getByRole("article")).toHaveCount(3);

  await screens
    .getByRole("searchbox", { name: "Search the library" })
    .fill("zzz");
  await screens.getByRole("button", { name: "Show everything" }).click();
  await expect(
    screens.getByRole("heading", { name: "All titles" }),
  ).toBeVisible();
});

test("the last episode finishes the title and can be undone", async ({
  page,
}) => {
  await page.goto(SHOWCASE);
  const screens = page.locator("#screens");
  const seen = screens.getByRole("button", {
    name: "Mark the next episode of Signal Lost as seen",
  });

  for (let episode = 7; episode <= 10; episode++) await seen.click();
  await expect(seen).toHaveCount(0);
  await expect(
    screens.getByRole("button", { name: /^Finished/ }),
  ).toContainText("3");

  const news = page.getByRole("region", { name: "Notifications" });
  await expect(news).toContainText("Signal Lost is finished");
  await news.getByRole("button", { name: "Undo" }).click();
  await expect(screens.getByText("Episode 10")).toBeVisible();
});

test("the catalog search puts names first", async ({ page }) => {
  await page.goto(`${SHOWCASE}components/`);
  await page.getByRole("searchbox", { name: "Search components" }).fill("ba");

  const main = page.getByRole("main");
  await expect(main.getByRole("article").first()).toContainText("Badge");
  await expect(main.getByRole("link", { name: "Alert" })).toHaveCount(0);
});

test("the catalog lists every public component", async ({ page }) => {
  await page.goto(`${SHOWCASE}components/`);
  const links = page
    .getByRole("navigation", { name: "Components" })
    .getByRole("link");
  const names = (await links.allTextContents()).filter(
    (name) => !name.startsWith("All components"),
  );

  expect(names.toSorted()).toEqual(COMPONENTS.toSorted());
  await expectAccessible(page);
  await expectNoOverflow(page);
});

test("an unknown component offers a way back", async ({ page }) => {
  await page.goto(`${SHOWCASE}components/nothing/`);

  await page.getByRole("link", { name: "See all components" }).click();

  await expect(
    page.getByRole("heading", { level: 1, name: "Components" }),
  ).toBeVisible();
});

for (const color of ["#7a2bff", "#101820", "#fff3b0", "#059669"]) {
  test(`the page stays readable with ${color} as its phosphor`, async ({
    page,
  }) => {
    await page.addInitScript(
      (value) =>
        localStorage.setItem(
          "frog-ui-showcase",
          JSON.stringify({ accent: "custom", color: value }),
        ),
      color,
    );
    await page.goto(SHOWCASE);
    await expect(page.locator("html")).toHaveAttribute("data-accent", "custom");

    await expectAccessible(page);
  });
}

test("on a phone the phosphors open from the bar", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(SHOWCASE);

  await page
    .getByRole("button", { name: "Change the phosphor of the page" })
    .click();
  await page.getByRole("radio", { name: "azure" }).first().check();

  await expect(page.locator("html")).toHaveAttribute("data-accent", "azure");
  await expectAccessible(page);
});

test("a new address opens at the top and going back keeps the place", async ({
  page,
}) => {
  await page.goto(`${SHOWCASE}components/`);
  await page.getByRole("heading", { level: 1 }).waitFor();
  await page.evaluate(() =>
    window.scrollTo({ top: 1500, behavior: "instant" }),
  );
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(1500);

  await page.evaluate(() => {
    window.location.hash = "#/components/button";
  });
  await page.getByRole("heading", { level: 1, name: "Button" }).waitFor();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);

  await page.goBack();
  await expect
    .poll(() => page.evaluate(() => Math.abs(window.scrollY - 1500)))
    .toBeLessThan(8);
});

test("an external link says that it opens a new tab", async ({ page }) => {
  await page.goto(`${SHOWCASE}components/link/`);

  await expect(
    page.locator(".show-stage .frog-link[target]").first(),
  ).toHaveAccessibleName("GitHub (opens in a new tab)");
});

for (const name of COMPONENTS) {
  test(`catalog page of ${name} is accessible and fits`, async ({ page }) => {
    await page.goto(`${SHOWCASE}components/${name.toLowerCase()}/`);
    await expect(page.getByRole("heading", { level: 1, name })).toBeVisible();

    await expectAccessible(page);
    await expectNoOverflow(page);
  });
}

test("the changelog reads like a page and leads to the parts", async ({
  page,
}) => {
  await page.goto(`${SHOWCASE}changelog/`);
  await expect(
    page.getByRole("heading", { level: 1, name: "Changelog" }),
  ).toBeVisible();
  await expectAccessible(page);
  await expectNoOverflow(page);

  // Whatever part the latest versions name (a fixed one moves to the folded older versions on the next release).
  const part = page.locator('main a[href*="/components/"]:visible').first();
  const name = (await part.textContent())!.trim();
  await part.click();
  await expect(
    page.getByRole("heading", { level: 1, name, exact: true }),
  ).toBeVisible();
});

test("every page comes drawn in the HTML, ready for search", async ({
  request,
}) => {
  const html = await (
    await request.get(`${SHOWCASE}components/button/`)
  ).text();

  expect(html).toContain("<h1");
  expect(html).toContain(">Button</h1>");
  expect(html).toMatch(/<title>Button: retro React [^<]+<\/title>/);
  expect(html).toContain(
    '<link rel="canonical" href="https://frog-ui.niloo.dev/components/button/"',
  );
  expect(html).toContain('"@type":"BreadcrumbList"');

  const home = await (await request.get(SHOWCASE)).text();
  expect(home).toContain(
    '"author":{"@type":"Person","@id":"https://www.niloo.dev/#person","name":"Ezequiel Nilo"',
  );

  const sitemap = await (await request.get(`${SHOWCASE}sitemap.xml`)).text();
  expect(sitemap).toContain(
    "<loc>https://frog-ui.niloo.dev/components/button/</loc>",
  );
  const llms = await (await request.get(`${SHOWCASE}llms.txt`)).text();
  expect(llms).toMatch(/^# frog-ui/);
  const robots = await (await request.get(`${SHOWCASE}robots.txt`)).text();
  expect(robots).toContain("Sitemap: https://frog-ui.niloo.dev/sitemap.xml");
  expect((await request.get(`${SHOWCASE}favicon.svg`)).ok()).toBe(true);
});

test("an old address with a hash moves to its own path", async ({ page }) => {
  await page.goto(`${SHOWCASE}#/components/card`);

  await expect(page).toHaveURL(/\/components\/card\/$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Card" }),
  ).toBeVisible();
});

test("links move between pages without loading the site again", async ({
  page,
}) => {
  await page.goto(SHOWCASE);
  await page.evaluate(() => {
    document.body.dataset.stayed = "yes";
  });

  await page.getByRole("link", { name: "Changelog" }).first().click();

  await expect(page).toHaveURL(/\/changelog\/$/);
  await expect(
    page.getByRole("heading", { level: 1, name: /Changelog/ }),
  ).toBeVisible();
  await expect(page.locator("body")).toHaveAttribute("data-stayed", "yes");
});

test("the opening screen fills its stage, before and after coming in", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(`${SHOWCASE}components/bootscreen/`);
  const stage = page.locator(".show-stage").first();
  const wide = async (selector: string) => {
    const box = await stage.locator(selector).first().boundingBox();
    const room = await stage.boundingBox();
    return (box?.width ?? 0) / (room?.width ?? 1);
  };

  await expect.poll(() => wide(".frog-boot-screen")).toBeGreaterThan(0.8);
  const start = stage.getByRole("button", { name: "Start" });
  await expect(start).toBeVisible();
  await page.waitForTimeout(400);
  await start.click();
  await expect.poll(() => wide(".frog-window")).toBeGreaterThan(0.8);
  await expect(stage.locator(".frog-window")).toBeFocused();
});

test("the terminal of the home keeps its height and scrolls", async ({
  page,
}) => {
  await page.goto(SHOWCASE);
  const shell = page.locator(".frog-terminal.show-shell");
  const field = shell.getByRole("textbox", { name: "Pond shell command" });
  await field.scrollIntoViewIfNeeded();
  const before = (await shell.boundingBox())!.height;

  for (let step = 0; step < 30; step += 1) {
    await field.fill("help");
    await field.press("Enter");
  }

  const after = (await shell.boundingBox())!.height;
  expect(after).toBeLessThanOrEqual(22 * 16 + 1);
  expect(after).toBeGreaterThanOrEqual(before - 1);
  const screen = shell.locator(".frog-terminal__screen");
  expect(
    await screen.evaluate(
      (element) => element.scrollHeight > element.clientHeight,
    ),
  ).toBe(true);
});
