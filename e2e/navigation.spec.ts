import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

const SHOWCASE = "http://localhost:5181/";
const story = (id: string) =>
  `http://localhost:6106/iframe.html?id=${id}&viewMode=story&globals=a11y.manual:!true`;

async function expectAccessible(page: Page) {
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(
    violations.map(({ id, nodes }) => `${id} ${nodes[0]?.target.join(" ")}`),
  ).toEqual([]);
}

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  page.on("pageerror", (error) => {
    throw error;
  });
});

test("the first Tab offers to skip the bar", async ({ page }) => {
  await page.goto(`${SHOWCASE}#/components`);
  await page.getByRole("heading", { level: 1 }).waitFor();

  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to the content" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press("Enter");

  await expect(page.getByRole("main")).toBeFocused();
  await expect(page).toHaveURL(/#\/components$/);
});

test("on a phone the places live in a drawer that closes on its own", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${SHOWCASE}#/components/pagination`);
  const menu = page.getByRole("button", { name: "All the parts" });

  await menu.click();
  const drawer = page.getByRole("dialog", { name: "All the parts" });
  await expect(
    drawer.getByRole("link", { name: "Pagination" }),
  ).toBeInViewport();
  await expect(drawer.getByRole("searchbox")).not.toBeFocused();
  await expectAccessible(page);
  await drawer.getByRole("searchbox").focus();
  await page.keyboard.press("Tab");
  await expect(
    drawer.getByRole("link", { name: "All components" }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(drawer).toBeHidden();
  await expect(menu).toBeFocused();

  await menu.click();
  await drawer.getByRole("link", { name: "Stepper" }).click();
  await expect(drawer).toBeHidden();
  await expect(
    page.getByRole("heading", { level: 1, name: "Stepper" }),
  ).toBeVisible();
});

test("the drawer goes away when the window gets room for the sidebar", async ({
  page,
}) => {
  await page.setViewportSize({ width: 600, height: 800 });
  await page.goto(`${SHOWCASE}#/components`);
  await page.getByRole("button", { name: "All the parts" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();

  await page.setViewportSize({ width: 1280, height: 800 });

  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(
    page.getByRole("navigation", { name: "Components" }),
  ).toBeVisible();
});

test("Ctrl K finds a component by typing and goes there", async ({ page }) => {
  await page.goto(SHOWCASE);
  await page.getByRole("heading", { level: 1 }).waitFor();

  await page.keyboard.press("Control+k");
  const field = page.getByRole("combobox", { name: "Search frog-ui" });
  await expect(field).toBeFocused();
  await expectAccessible(page);

  await page.keyboard.type("date");
  await expect(page.getByRole("option").first()).toContainText("DatePicker");
  await page.keyboard.press("Enter");

  await expect(
    page.getByRole("heading", { level: 1, name: "DatePicker" }),
  ).toBeVisible();
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("the palette keeps the chosen line in sight and gives the focus back", async ({
  page,
}) => {
  await page.goto(story("organisms-commandpalette--many"));
  await expect(page.getByRole("combobox")).toBeFocused();

  await page.keyboard.press("ArrowUp");
  const last = page.getByRole("option", { selected: true });
  await expect(last).toContainText("Frog number 50");
  await expect(last).toBeInViewport({ ratio: 1 });

  await page.keyboard.press("Escape");
  const trigger = page.getByRole("button", { name: "Find anything" });
  await trigger.click();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});

test("a folded sidebar shows the names beside the icons", async ({ page }) => {
  await page.goto(story("organisms-sidebar--only-icons"));
  const inbox = page.getByRole("button", { name: "Inbox" });

  await inbox.hover();
  const tip = page.getByRole("tooltip").filter({ hasText: "Inbox" });
  await expect(tip).toBeVisible();
  const [icon, name] = [await inbox.boundingBox(), await tip.boundingBox()];
  expect(name!.x).toBeGreaterThanOrEqual(icon!.x + icon!.width);

  await page.getByRole("button", { name: "Show the names" }).click();
  await expect(inbox).toContainText("Inbox");
});

test("the hidden part of a path opens as a menu", async ({ page }) => {
  await page.goto(story("molecules-breadcrumb--deep"));

  await page.getByRole("button", { name: "More folders" }).click();

  await expect(page.getByRole("menuitem").first()).toBeFocused();
});

test("pages become a short count where there is no room", async ({ page }) => {
  await page.goto(`${SHOWCASE}#/components/pagination`);
  const pages = page.locator(".show-stage .frog-pagination");
  await expect(pages.getByRole("button", { name: /24/ })).toBeVisible();

  await page.setViewportSize({ width: 360, height: 800 });
  await expect(pages.getByRole("button", { name: /24/ })).toBeHidden();
  await pages.getByRole("button", { name: "Next page" }).click();
  await expect(pages).toContainText("7 / 24");
});

test("one question opens at a time, by keyboard", async ({ page }) => {
  await page.goto(SHOWCASE);
  const first = page.getByText("How heavy is it?");
  const second = page.getByText("Do I need Tailwind?");
  const answer = page.getByText("there are no runtime dependencies");
  await first.scrollIntoViewIfNeeded();
  await expect(answer).toBeVisible();

  await page.locator("summary", { has: second }).focus();
  await page.keyboard.press("Enter");

  await expect(page.getByText("It is plain CSS.")).toBeVisible();
  await expect(answer).toBeHidden();
});

test("the filter opens the best match with Enter, or says there is none", async ({
  page,
}) => {
  await page.goto(`${SHOWCASE}#/components/stepper`);
  const filter = page.getByRole("searchbox", { name: "Search components" });

  await filter.fill("zebra");
  await expect(page.getByText('Nothing answers to "zebra".')).toBeVisible();
  await page.getByRole("button", { name: "Clear search" }).click();
  await expect(filter).toHaveValue("");

  await filter.fill("modal");
  await filter.press("Enter");
  await expect(
    page.getByRole("heading", { level: 1, name: "Dialog" }),
  ).toBeVisible();
});

test("on a short screen the palette keeps its field in place", async ({
  page,
}) => {
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto(story("organisms-commandpalette--many"));
  const field = page.getByRole("combobox");
  await expect(field).toBeFocused();

  await page.keyboard.press("ArrowUp");

  await expect(page.getByRole("option", { selected: true })).toBeInViewport();
  await expect(field).toBeInViewport({ ratio: 1 });
});
