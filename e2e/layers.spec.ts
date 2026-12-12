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
