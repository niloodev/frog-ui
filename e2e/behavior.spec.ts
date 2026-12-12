import { expect, test } from "@playwright/test";

const story = (id: string) =>
  `http://localhost:6106/iframe.html?id=${id}&viewMode=story&globals=a11y.manual:!true`;

test("a block taller than many screens still comes in, and lets go", async ({
  page,
}) => {
  await page.goto(story("atoms-reveal--taller-than-the-screen"));
  const block = page.locator(".frog-reveal");

  await expect(block).toHaveAttribute("data-state", "shown");
  await expect
    .poll(() => block.evaluate((element) => element.getAnimations().length))
    .toBe(0);
  await expect(block).toHaveCSS("opacity", "1");
  await expect(block).toHaveCSS("transform", "none");
});

test("the rise effect also plays on the way out", async ({ page }) => {
  await page.goto(story("atoms-reveal--rise"));

  await page.getByRole("button", { name: "Turn off" }).click();

  const names = await page
    .locator(".frog-reveal")
    .evaluate((element) =>
      element.getAnimations().map((run) => (run as CSSAnimation).animationName),
    );
  expect(names).toEqual(["frog-reveal-rise-out"]);
});

test("items of a full segmented control never cover each other", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto(story("molecules-segmentedcontrol--many-items"));

  const clipped = await page
    .locator(".frog-segmented__item")
    .evaluateAll((items) =>
      items
        .filter((item) => item.scrollWidth > item.clientWidth + 1)
        .map((item) => item.textContent),
    );
  expect(clipped).toEqual([]);
});

test("an address with an odd hash still opens the showcase", async ({
  page,
}) => {
  await page.goto("http://localhost:5181/#1");

  await expect(
    page.getByRole("heading", { name: "Go ahead, press things" }),
  ).toBeVisible();
});

test("the scroll meter follows the page", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(story("molecules-scrollmeter--long-page"));
  const value = page.locator(".frog-scroll-meter__value");
  await expect(value).toHaveText("0%");

  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));

  await expect(value).toHaveText("100%");
});

test("the light of the grid follows the pointer, unless motion is reduced", async ({
  page,
}) => {
  const light = () =>
    page
      .locator(".frog-grid")
      .evaluate((grid) => grid.style.getPropertyValue("--frog-grid-x"));

  await page.goto(story("molecules-gridbackground--interactive"));
  await expect
    .poll(async () => {
      await page.mouse.move(300, 200);
      await page.mouse.move(310, 210);
      return light();
    })
    .not.toBe("");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await page.mouse.move(300, 200);
  await page.mouse.move(310, 210);
  expect(await light()).toBe("");
});
