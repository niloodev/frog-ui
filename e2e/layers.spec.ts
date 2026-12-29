import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

const SHOWCASE = "http://localhost:5181/";
const story = (id: string) =>
  `http://localhost:6106/iframe.html?id=molecules-${id}&viewMode=story&globals=a11y.manual:!true`;

async function expectAccessible(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .disableRules(["region", "page-has-heading-one", "landmark-one-main"])
    .analyze();
  expect(
    violations.map(({ id, nodes }) => `${id} ${nodes[0]?.target.join(" ")}`),
  ).toEqual([]);
}

test("a dialog holds the focus, closes with Escape and gives it back", async ({
  page,
}) => {
  await page.goto(story("dialog--default"));
  const trigger = page.getByRole("button", { name: "Rename save" });

  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Rename save" });
  await expect(page.getByRole("textbox", { name: "Name" })).toBeFocused();
  for (let press = 0; press < 8; press++) {
    await page.keyboard.press("Tab");
    const escaped = await page.evaluate(
      () =>
        document.activeElement !== document.body &&
        !document.activeElement?.closest("dialog"),
    );
    expect(escaped).toBe(false);
  }

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("a press outside closes a dialog, and a drag out of it does not", async ({
  page,
}) => {
  await page.goto(story("dialog--open"));
  const dialog = page.getByRole("dialog");
  const box = (await page.locator(".frog-modal__panel").boundingBox())!;

  await page.mouse.move(box.x + 40, box.y + 40);
  await page.mouse.down();
  await page.mouse.move(5, 5);
  await page.mouse.up();
  await expect(dialog).toBeVisible();

  await page.mouse.click(5, 5);
  await expect(dialog).toBeHidden();
});

test("a question ignores a press outside, and Escape is the safe answer", async ({
  page,
}) => {
  await page.goto(story("alertdialog--open"));
  const dialog = page.getByRole("alertdialog");
  await expect(page.getByRole("button", { name: "Keep it" })).toBeFocused();

  await page.mouse.click(5, 5);
  await expect(dialog).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("Escape closes one layer at a time", async ({ page }) => {
  await page.goto(SHOWCASE);
  const screens = page.locator("#screens");

  await screens.getByRole("button", { name: "Kelp", exact: true }).click();
  const drawer = page.getByRole("dialog", { name: "Kelp" });
  await drawer.getByRole("button", { name: "Remove" }).click();
  const question = page.getByRole("alertdialog", { name: "Remove Kelp?" });
  await expect(question).toBeVisible();
  await expectAccessible(page);

  await question.getByRole("button", { name: "Keep it" }).click();
  await expect(question).toBeHidden();
  await expect(drawer).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(drawer).toBeHidden();
});

for (const { id, side } of [
  { id: "drawer--right", side: "right" },
  { id: "drawer--left", side: "left" },
  { id: "drawer--bottom", side: "bottom" },
] as const) {
  test(`${id} sits on its edge`, async ({ page }) => {
    await page.setViewportSize({ width: 900, height: 600 });
    await page.goto(story(id));
    const panel = page.locator(".frog-modal__panel");
    await expect(panel).toBeVisible();
    await expect
      .poll(async () => {
        const box = (await panel.boundingBox())!;
        return {
          right: Math.round(900 - box.x - box.width),
          left: Math.round(box.x),
          bottom: Math.round(600 - box.y - box.height),
        }[side];
      })
      .toBe(0);
  });
}

test("the page stays still behind a modal", async ({ page }) => {
  await page.goto(SHOWCASE);
  const tape = page
    .locator("#screens")
    .getByRole("button", { name: "Kelp", exact: true });
  await tape.evaluate((element) =>
    element.scrollIntoView({ block: "center", behavior: "instant" }),
  );
  const before = await page.evaluate(() => scrollY);

  await tape.dispatchEvent("click");
  await expect(page.getByRole("dialog", { name: "Kelp" })).toBeVisible();
  await page.mouse.move(100, 300);
  await page.mouse.wheel(0, 600);
  await page.waitForTimeout(200);

  expect(await page.evaluate(() => scrollY)).toBe(before);
});

test("a message can be answered while a drawer is open", async ({ page }) => {
  await page.goto(SHOWCASE);
  await page
    .locator("#screens")
    .getByRole("button", { name: "Signal Lost", exact: true })
    .first()
    .click();
  const drawer = page.getByRole("dialog", { name: "Signal Lost" });

  await drawer.getByRole("button", { name: "Mark episode 7" }).click();
  await expect(drawer.getByText("7 of 10 eps")).toBeVisible();
  await page.getByRole("button", { name: "Undo" }).click();

  await expect(drawer.getByText("6 of 10 eps")).toBeVisible();
  await expect(drawer).toBeVisible();
});

test("the same menu opens with the pointer and with the keyboard", async ({
  page,
}) => {
  await page.goto(SHOWCASE);
  const tape = page
    .locator("#screens")
    .getByRole("button", { name: "Kelp", exact: true });

  await tape.click({ button: "right" });
  const menu = page.getByRole("menu", { name: "Kelp" });
  await expect(menu).toBeVisible();
  await expectAccessible(page);
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();

  await tape.focus();
  await page.keyboard.press("Shift+F10");
  await expect(page.getByRole("menuitem", { name: "Details" })).toBeFocused();
  await page.keyboard.press("End");
  await expect(page.getByRole("menuitem", { name: "Remove" })).toBeFocused();
});

test("a tooltip shows on focus, stays in the window and leaves with Escape", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 300 });
  await page.goto(story("tooltip--default"));
  await expect(page.getByRole("button", { name: "Screen" })).toBeVisible();

  await page.keyboard.press("Tab");
  const tip = page.getByRole("tooltip");
  await expect(tip).toBeVisible();
  const box = (await tip.boundingBox())!;
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.x + box.width).toBeLessThanOrEqual(320);

  await page.keyboard.press("Escape");
  await expect(tip).toBeHidden();
});

test("a question closes after its work, with the button still turning", async ({
  page,
}) => {
  await page.goto(story("alertdialog--takes-a-while"));
  const trigger = page.getByRole("button", { name: "Delete save" });

  await trigger.click();
  const confirm = page
    .getByRole("alertdialog")
    .getByRole("button", { name: "Delete save" });
  await confirm.click();
  await expect(confirm).toHaveAttribute("aria-busy", "true");
  await page.keyboard.press("Escape");
  await page.keyboard.press("Escape");
  await expect(confirm).toBeVisible();

  await expect(page.locator("dialog")).not.toHaveAttribute("open");
  await expect(trigger).toBeFocused();
});

test("a dialog that scrolls closes too", async ({ page }) => {
  await page.setViewportSize({ width: 700, height: 360 });
  await page.goto(story("dialog--long-content"));
  await expect(page.getByRole("dialog")).toBeVisible();

  await page.keyboard.press("Escape");

  await expect(page.locator("dialog")).not.toHaveAttribute("open");
});

test("removing a tape leaves the focus on the next one", async ({ page }) => {
  await page.goto(SHOWCASE);
  const tape = (name: string) =>
    page.locator("#screens").getByRole("button", { name, exact: true }).first();

  await tape("Signal Lost").click();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Remove" })
    .click();
  await page.getByRole("button", { name: "Remove tape" }).click();

  await expect(tape("Night Shift Diner")).toBeFocused();
});

test("a second message does not restart the first", async ({ page }) => {
  await page.goto(story("toaster--default"));
  const lines = page.locator(".frog-toast__time");
  const spent = () =>
    lines
      .first()
      .evaluate((line) => Number(line.getAnimations()[0]!.currentTime));

  await page.getByRole("button", { name: "Save" }).click();
  await page.mouse.move(5, 5);
  await page.waitForTimeout(900);
  const before = await spent();
  await page.getByRole("button", { name: "Save" }).click();
  await expect(lines).toHaveCount(2);

  expect(await spent()).toBeGreaterThanOrEqual(before);
});

test.describe("with a finger", () => {
  test.use({ hasTouch: true, isMobile: true });

  test("holding a card opens its menu, and not the card", async ({ page }) => {
    await page.goto(story("contextmenu--over-a-button"));
    const card = page.locator(".frog-context-menu .frog-poster");
    await expect(card).toBeVisible();
    const box = (await card.boundingBox())!;
    const touch = await page.context().newCDPSession(page);

    await touch.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x: box.x + 30, y: box.y + 30 }],
    });
    await page.waitForTimeout(700);
    await touch.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    });

    await page.waitForTimeout(300);
    await expect(page.getByRole("menu", { name: "Slot 1" })).toBeVisible();
  });
});

test("undoing one thing leaves the others alone", async ({ page }) => {
  await page.goto(SHOWCASE);
  await page
    .locator("#screens")
    .getByRole("button", { name: "Signal Lost", exact: true })
    .first()
    .click();
  const drawer = page.getByRole("dialog", { name: "Signal Lost" });

  await drawer.getByRole("button", { name: "Mark episode 7" }).click();
  await drawer.getByRole("radio", { name: "2 stars" }).dispatchEvent("click");
  await page.getByRole("button", { name: "Undo" }).click();

  await expect(drawer.getByText("6 of 10 eps")).toBeVisible();
  await expect(drawer.getByRole("radio", { name: "2 stars" })).toBeChecked();
});

test("an arrow right after opening a tape changes nothing", async ({
  page,
}) => {
  await page.goto(SHOWCASE);
  const tape = page
    .locator("#screens")
    .getByRole("button", { name: "Kelp", exact: true });
  await tape.focus();
  await page.keyboard.press("Enter");
  const drawer = page.getByRole("dialog", { name: "Kelp" });
  const shelf = drawer.getByRole("radio", { name: "Finished" });

  await expect(shelf).toBeChecked();
  await expect(shelf).toBeFocused();
});

test("a tape without a name sends the cursor back to the field", async ({
  page,
}) => {
  await page.goto(SHOWCASE);
  await page.getByRole("button", { name: "Add tape" }).click();
  const dialog = page.getByRole("dialog", { name: "Add a tape" });

  await dialog.getByRole("button", { name: "Add tape" }).click();

  await expect(dialog.getByRole("textbox", { name: "Title" })).toBeFocused();
  await expect(dialog.getByRole("alert")).toBeVisible();
});

test("a dialog is still usable at 400% of zoom", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 256 });
  await page.goto(story("dialog--open"));
  const field = page.getByRole("textbox", { name: "Name" });

  await field.scrollIntoViewIfNeeded();
  await expect(field).toBeInViewport({ ratio: 0.9 });
  const done = page.getByRole("button", { name: "Rename", exact: true });
  await done.scrollIntoViewIfNeeded();
  await expect(done).toBeInViewport({ ratio: 0.9 });
});

test("Escape hides a tooltip before the layer behind it", async ({ page }) => {
  await page.goto(story("tooltip--in-a-dialog"));
  const dialog = page.getByRole("dialog");
  const tip = page.getByRole("tooltip");
  await expect(tip).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(tip).toBeHidden();
  await expect(dialog).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("a dialog whose owner says no survives every Escape", async ({ page }) => {
  await page.goto(story("dialog--that-stays"));
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();

  for (let press = 0; press < 4; press++) await page.keyboard.press("Escape");

  await expect(dialog).toBeVisible();
  await page.getByRole("button", { name: "Discard" }).click();
  await expect(dialog).toBeHidden();
});

const CONTEXT = "contextmenu--tall";

test("a tall menu slides until all of it fits", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto(story(CONTEXT));
  const card = page.locator(".frog-context-menu .frog-card");
  await expect(card).toBeVisible();

  await page.mouse.click(200, 360, { button: "right" });
  const popup = page.locator(".frog-menu");
  await expect(page.getByRole("menu", { name: "Slot 1" })).toBeVisible();

  const fits = await popup.evaluate((menu) => {
    const { top, bottom } = menu.getBoundingClientRect();
    return {
      scrolls: menu.scrollHeight > menu.clientHeight + 1,
      inside: top >= 0 && bottom <= innerHeight,
    };
  });
  expect(fits).toEqual({ scrolls: false, inside: true });
});

test("a menu taller than the window scrolls inside", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 300 });
  await page.goto(story(CONTEXT));
  await expect(page.locator(".frog-context-menu .frog-card")).toBeVisible();

  await page.mouse.click(200, 100, { button: "right" });
  await page.keyboard.press("End");

  await expect(page.getByRole("menuitem", { name: "Delete" })).toBeInViewport({
    ratio: 1,
  });
});

test("a menu gives the focus back without scrolling the page", async ({
  page,
}) => {
  await page.setViewportSize({ width: 800, height: 260 });
  await page.goto(story("contextmenu--over-a-button"));
  const title = page.getByRole("button", { name: "Slot 1" });
  await title.focus();
  await page.evaluate(() => scrollTo(0, 0));
  await expect(title).not.toBeInViewport();

  await page.locator(".frog-poster__cover").dispatchEvent("contextmenu", {
    button: 2,
    clientX: 60,
    clientY: 60,
  });
  await expect(page.getByRole("menu")).toBeVisible();
  await page.keyboard.press("Escape");

  await expect(title).toBeFocused();
  expect(await page.evaluate(() => scrollY)).toBe(0);
});

test("a menu beside another walks, flips at the edge and stays accessible", async ({
  page,
}) => {
  await page.goto(story("dropdownmenu--with-submenu"));
  await page.getByRole("button", { name: "More" }).click();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowRight");
  await expect(
    page.getByRole("menuitemradio", { name: "Main story" }),
  ).toBeFocused();
  await expectAccessible(page);

  await page.keyboard.press("End");
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("menuitem", { name: "2024" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("menuitem", { name: "Older", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "More" })).toBeFocused();

  for (const width of [320, 1280]) {
    await page.setViewportSize({ width, height: 700 });
    await page.getByRole("button", { name: "More" }).click();
    await page.getByRole("menuitem", { name: "Move to folder" }).click();
    await expect(page.locator(".frog-menu .frog-menu").first()).toHaveAttribute(
      "data-side",
      width === 320 ? "sheet" : "right",
    );
    const box = (await page
      .getByRole("menu", { name: "Move to folder" })
      .boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(width);
    await page.keyboard.press("Escape");
    await page.keyboard.press("Escape");
  }
});

test("the pointer reaches the menu beside, across other items", async ({
  page,
}) => {
  await page.goto(story("dropdownmenu--with-submenu"));
  await page.getByRole("button", { name: "More" }).click();
  await page.getByRole("menuitem", { name: "Move to folder" }).hover();
  const target = page.getByRole("menuitemradio", { name: "Speedruns" });
  await expect(target).toBeVisible();
  const box = (await target.boundingBox())!;

  await page.mouse.move(box.x + 30, box.y + box.height / 2, { steps: 12 });
  await page.waitForTimeout(350);
  await expect(target).toBeFocused();
  await page.mouse.click(box.x + 30, box.y + box.height / 2);

  await expect(page.getByRole("menu")).toHaveCount(0);
});

test("a tooltip in the window buttons keeps the last one red", async ({
  page,
}) => {
  await page.goto(story("topbar--flush-with-tooltips"));
  const close = page.getByRole("button", { name: "Close" });
  const box = (await close.boundingBox())!;
  expect(box.x + box.width).toBe(page.viewportSize()!.width);

  const danger = await close.evaluate((button) => {
    const probe = document.createElement("i");
    probe.style.color = "var(--frog-danger)";
    button.append(probe);
    const { color } = getComputedStyle(probe);
    probe.remove();
    return color;
  });
  await close.hover();
  await expect(page.locator(".frog-tooltip:popover-open")).toHaveText("Close");
  await expect(close).toHaveCSS("color", danger);
});

test("the menu beside waits for a slow diagonal, and closes for who stops", async ({
  page,
}) => {
  await page.goto(story("dropdownmenu--with-submenu"));
  await page.getByRole("button", { name: "More" }).click();
  const item = page.getByRole("menuitem", { name: "Move to folder" });
  const from = (await item.boundingBox())!;
  const start = { x: from.x + 40, y: from.y + from.height / 2 };
  await page.mouse.move(start.x, start.y);
  const target = page.getByRole("menuitem", { name: "Older", exact: true });
  await expect(target).toBeVisible();
  const to = (await target.boundingBox())!;
  const end = { x: to.x + 20, y: to.y + to.height / 2 };

  const steps = 30;
  for (let step = 1; step <= steps; step += 1) {
    const part = step / steps;
    await page.mouse.move(
      start.x + (end.x - start.x) * part,
      start.y + (end.y - start.y) * part,
    );
    await page.waitForTimeout(25);
  }
  await expect(target).toBeFocused();

  const other = page.getByRole("menuitem", { name: "Delete" });
  await other.hover();
  await expect(other).not.toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await expect(target).toHaveCount(0);
});

test("menus beside keep the side the first one had to take", async ({
  page,
}) => {
  await page.setViewportSize({ width: 900, height: 600 });
  await page.goto(story("dropdownmenu--with-submenu"));
  await page.addStyleTag({
    content: ".frog-story { display: flex; justify-content: flex-end }",
  });
  await page.getByRole("button", { name: "More" }).click();
  await page.getByRole("menuitem", { name: "Move to folder" }).click();
  await page.getByRole("menuitem", { name: "Older", exact: true }).click();
  await expect(page.getByRole("menuitem", { name: "2024" })).toBeFocused();

  const sides = await page
    .locator(".frog-menu .frog-menu")
    .evaluateAll((menus) =>
      menus.map((menu) => (menu as HTMLElement).dataset.side),
    );
  expect(sides.filter(Boolean)).toEqual(["left", "left"]);
});

test("a right click puts no ring on an item until a key moves the focus", async ({
  page,
}) => {
  await page.goto(story("contextmenu--tall"));
  await page.locator(".frog-context-menu").click({ button: "right" });
  const first = page.getByRole("menuitem", {
    name: "Move to shelf 1",
    exact: true,
  });
  await expect(first).toBeVisible();
  await expect(first).not.toBeFocused();

  await page.keyboard.press("ArrowDown");
  await expect(first).toBeFocused();
  await expect(first).toHaveCSS("outline-style", "solid");
  await expect(first).not.toHaveCSS("outline-color", "rgba(0, 0, 0, 0)");
});

test.describe("menus with a finger", () => {
  test.use({ hasTouch: true, isMobile: true });

  test("a menu with no room beside is a sheet with a way back", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 640 });
    await page.goto(story("dropdownmenu--with-submenu"));
    await page.getByRole("button", { name: "More" }).tap();
    const parent = page.getByRole("menuitem", { name: "Move to folder" });
    await parent.tap();
    const sheet = page.getByRole("menu", { name: "Move to folder" });
    await expect(sheet).toBeVisible();
    await expectAccessible(page);

    await expect(
      sheet.getByRole("menuitemradio", { name: "Main story" }),
    ).toBeFocused();
    await page.keyboard.press("ArrowUp");
    const back = sheet.getByRole("menuitem", { name: "Back, Move to folder" });
    await expect(back).toBeFocused();
    await back.tap();

    await expect(sheet).toBeHidden();
    await expect(parent).toBeVisible();
  });

  test("the small button of a card is easy to hit", async ({ page }) => {
    await page.goto(
      story("contextmenu--tall").replace(
        /id=[^&]+/,
        "id=molecules-postercard--with-action",
      ),
    );
    const button = page.getByRole("button", { name: "More" });
    const hits = await button.evaluate((element) => {
      const box = element.getBoundingClientRect();
      const middle = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
      return [-20, 20].map((away) =>
        element.contains(document.elementFromPoint(middle.x + away, middle.y)),
      );
    });
    expect(hits).toEqual([true, true]);
  });
});

test("with no room beside, the pointer alone does not open the next menu", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await page.goto(story("dropdownmenu--with-submenu"));
  await page.getByRole("button", { name: "More" }).click();
  const item = page.getByRole("menuitem", { name: "Move to folder" });

  await item.hover();
  await page.waitForTimeout(400);

  await expect(item).toHaveAttribute("aria-expanded", "false");
  await item.click();
  await expect(
    page.getByRole("menu", { name: "Move to folder" }),
  ).toBeVisible();
});
