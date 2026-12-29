import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

const story = (id: string) =>
  `http://localhost:6106/iframe.html?id=${id}&viewMode=story&globals=a11y.manual:!true`;

async function expectAccessible(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .disableRules(["region", "page-has-heading-one", "landmark-one-main"])
    .analyze();
  expect(
    violations.map(({ id, nodes }) => `${id} ${nodes[0]?.target.join(" ")}`),
  ).toEqual([]);
}

for (const id of ["combobox--default", "multiselect--chosen"]) {
  test(`the open list of ${id} is accessible and sticks to its field`, async ({
    page,
  }) => {
    await page.goto(story(`molecules-${id}`));
    const field = page.getByRole("combobox");
    await field.click();
    const list = page.locator(".frog-options");
    await expect(list).toBeVisible();
    await expectAccessible(page);

    const gap = await page.evaluate(() => {
      const box = document.querySelector(".frog-options")!;
      const anchor = document.querySelector(".frog-input, .frog-tag-box")!;
      const [one, two] = [box, anchor].map((e) => e.getBoundingClientRect());
      return {
        below: Math.round(one!.top - two!.bottom),
        width: Math.round(one!.width - two!.width),
      };
    });
    expect(gap).toEqual({ below: 8, width: 0 });

    await page.mouse.click(5, 400);
    await expect(list).toBeHidden();
  });
}

test("the list opens upwards when there is no room below", async ({ page }) => {
  await page.setViewportSize({ width: 400, height: 420 });
  await page.goto(story("molecules-combobox--default"));
  await page.addStyleTag({ content: ".frog-story { padding-top: 260px; }" });

  await page.getByRole("combobox").click();

  const above = await page.evaluate(
    () =>
      document.querySelector(".frog-options")!.getBoundingClientRect().bottom <=
      document.querySelector(".frog-input")!.getBoundingClientRect().top,
  );
  expect(above).toBe(true);
});

test("a day is picked with the keyboard alone", async ({ page }) => {
  await page.goto(story("molecules-datepicker--chosen"));
  const button = page.getByRole("button", { name: "Open the calendar" });

  await button.focus();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("button", { name: "Saturday, December 12, 2026" }),
  ).toBeFocused();
  await expectAccessible(page);
  await page.keyboard.press("PageDown");
  await page.keyboard.press("ArrowUp");
  await page.keyboard.press("Enter");

  await expect(page.getByLabel("Release day")).toHaveValue("2027-01-05");
  await expect(button).toBeFocused();
});

test("pasting a phone code fills every box", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto(story("molecules-pininput--default"));
  await page.evaluate(() => navigator.clipboard.writeText("204 817"));

  await page.getByRole("textbox").click();
  await page.keyboard.press("ControlOrMeta+v");

  await expect(page.getByRole("textbox")).toHaveValue("204817");
  await expect(page.locator(".frog-pin__box[data-filled]")).toHaveCount(6);
});

test("the settings form sends every field and goes back on reset", async ({
  page,
}) => {
  await page.goto("http://localhost:5181/");
  await page.getByRole("radio", { name: "Settings", exact: true }).check();
  const form = page.locator(".show-settings");

  await page.getByLabel("Old saves").setInputFiles([
    { name: "one.sav", mimeType: "", buffer: Buffer.from("1") },
    { name: "two.sav", mimeType: "", buffer: Buffer.from("22") },
  ]);
  await page.getByLabel("Name", { exact: true }).fill("Otto");
  await expect(form.getByRole("heading", { name: "Otto" })).toBeVisible();

  const sent = () =>
    form.evaluate((element: HTMLFormElement) => {
      const data = new FormData(element);
      return {
        name: data.get("name"),
        home: data.get("home"),
        skills: data.getAll("skill"),
        awake: data.getAll("awake"),
        saves: data.get("saves"),
        files: data.getAll("old").map((file) => (file as File).name),
      };
    });
  expect(await sent()).toEqual({
    name: "Otto",
    home: "north",
    skills: ["tiles", "napping"],
    awake: ["Rain", "Full moon"],
    saves: "here",
    files: ["one.sav", "two.sav"],
  });

  await form.getByRole("radio", { name: /In the cloud/ }).check();
  await form.getByRole("button", { name: "Undo changes" }).click();

  expect(await sent()).toMatchObject({
    name: "Ines Prado",
    saves: "here",
    files: [""],
  });
});

test("leaving the tags never moves what is being pressed", async ({ page }) => {
  await page.goto("http://localhost:5181/");
  await page.getByRole("radio", { name: "Settings", exact: true }).check();
  const tags = page.getByRole("textbox", { name: "Good at" });
  const lock = page.getByRole("switch", { name: "Lock at sunrise" });

  await tags.click();
  await page.keyboard.type("croaking,");
  await lock.click();
  await expect(lock).toBeChecked();

  await page.getByRole("button", { name: "Remove croaking" }).click();
  await tags.click();
  await page.keyboard.type("long jumps over water");
  await lock.click();
  await expect(lock).not.toBeChecked();
  await expect(
    page.getByRole("button", { name: "Remove long jumps over water" }),
  ).toBeVisible();
});

test("a tag still being typed goes with the form", async ({ page }) => {
  await page.goto("http://localhost:5181/");
  await page.getByRole("radio", { name: "Settings", exact: true }).check();
  await page.evaluate(() => {
    document
      .querySelector<HTMLFormElement>(".show-settings")!
      .addEventListener("submit", (event) => {
        document.body.dataset.sent = new FormData(
          event.currentTarget as HTMLFormElement,
        )
          .getAll("skill")
          .join();
      });
  });

  await page.getByRole("textbox", { name: "Good at" }).click();
  await page.keyboard.type("late");
  await page.getByRole("button", { name: "Save", exact: true }).click();

  await expect(page.locator("body")).toHaveAttribute(
    "data-sent",
    "tiles,napping,late",
  );
});

test("a new code takes the place of the expired one", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto(story("molecules-pininput--with-error"));
  const field = page.getByRole("textbox");
  await page.evaluate(() => navigator.clipboard.writeText("987 654"));

  await field.click();
  await page.keyboard.press("ControlOrMeta+v");
  await expect(field).toHaveValue("987654");

  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.press("Backspace");
  await expect(field).toHaveValue("");
});

test("a refused file never goes with the form", async ({ page }) => {
  await page.goto("http://localhost:5181/");
  await page.getByRole("radio", { name: "Settings", exact: true }).check();
  const sent = (name: string) =>
    page
      .locator(".show-settings")
      .evaluate(
        (form: HTMLFormElement, field) =>
          new FormData(form).getAll(field).map((file) => (file as File).name),
        name,
      );
  const saves = page.getByLabel("Old saves");
  const notes = {
    name: "notes.txt",
    mimeType: "text/plain",
    buffer: Buffer.from("x"),
  };

  await saves.setInputFiles(notes);
  await expect(page.getByText("notes.txt was left out")).toBeVisible();
  expect(await sent("old")).toEqual([""]);

  await saves.setInputFiles({ ...notes, name: "good.sav" });
  await saves.setInputFiles(notes);
  expect(await sent("old")).toEqual(["good.sav"]);

  const picture = page.getByLabel("Picture: Change picture");
  await picture.setInputFiles({
    name: "frog.png",
    mimeType: "image/png",
    buffer: Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
      "base64",
    ),
  });
  await picture.setInputFiles(notes);
  expect(await sent("picture")).toEqual(["frog.png"]);
});

test("the calendar scrolls inside a short screen and its button closes it", async ({
  page,
}) => {
  await page.setViewportSize({ width: 640, height: 260 });
  await page.goto(story("molecules-datepicker--chosen"));
  const button = page.getByRole("button", { name: "Open the calendar" });
  const popup = page.locator(".frog-date-picker__popup");

  await button.click();
  await expect(popup).toBeVisible();
  const box = (await popup.boundingBox())!;
  expect(box.y).toBeGreaterThanOrEqual(0);
  expect(box.y + box.height).toBeLessThanOrEqual(260);
  expect(
    await popup.evaluate((element) => element.scrollHeight),
  ).toBeGreaterThan(box.height);

  await button.click();
  await expect(popup).toBeHidden();
});

for (const { id, text } of [
  { id: "combobox--inline", text: "mill" },
  { id: "multiselect--inline", text: "arc" },
]) {
  test(`${id} keeps its size until the press outside ends`, async ({
    page,
  }) => {
    await page.goto(story(`molecules-${id}`));
    await expect(page.getByRole("listbox")).toBeVisible();
    await page.evaluate(() => {
      const button = document.createElement("button");
      button.textContent = "Below";
      button.onclick = () => (button.textContent = "Pressed");
      document.querySelector(".frog-options")!.after(button);
    });

    await page.getByRole("combobox").fill(text);
    await expect(page.getByRole("option")).toHaveCount(1);
    await page.getByRole("button", { name: "Below" }).click();

    await expect(page.getByRole("button", { name: "Pressed" })).toBeVisible();
    await expect(page.getByRole("option")).not.toHaveCount(1);
  });
}

test("each half of a star is a choice, previewed before the press", async ({
  page,
}) => {
  await page.goto(story("atoms-rating--half-stars"));
  const second = page.locator(".frog-rating__option").nth(1);
  const box = (await second.boundingBox())!;
  const lit = second.locator(".frog-rating__full");

  await page.mouse.move(box.x + box.width * 0.25, box.y + box.height / 2);
  await expect(lit).toHaveCSS("clip-path", "inset(0px 50% 0px 0px)");
  await page.mouse.down();
  await page.mouse.up();
  await expect(page.getByRole("radio", { name: "1.5 stars" })).toBeChecked();
  const value = page.locator(".frog-rating__value");
  await expect(value).toHaveText("1.5/5");
  await page.mouse.move(box.x + box.width * 0.75, box.y + box.height / 2);
  await expect(value).toHaveText("2/5");
  await page.mouse.move(box.x + box.width * 0.25, box.y + box.height / 2);
  await expect(value).toHaveText("Clear rating");
  await page.mouse.down();
  await page.mouse.up();
  await expect(value).toHaveText("No rating");
  await expect(lit).toHaveCSS("clip-path", "inset(0px 100% 0px 0px)");

  await page.mouse.click(box.x + box.width * 0.75, box.y + box.height / 2);
  await expect(page.getByRole("radio", { name: "2 stars" })).toBeChecked();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("radio", { name: "2.5 stars" })).toBeChecked();
  await expectAccessible(page);
});

test.describe("half stars with a finger", () => {
  test.use({ hasTouch: true, isMobile: true });

  test("give each half room enough, also on a narrow screen", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(story("atoms-rating--half-sizes"));
    await expect(page.locator(".frog-rating")).toHaveCount(4);

    const widths = await page
      .locator(".frog-rating__half")
      .evaluateAll((halves) =>
        halves.map((half) => half.getBoundingClientRect().width),
      );
    expect(Math.min(...widths)).toBeGreaterThanOrEqual(24);
    await page
      .getByRole("group", { name: "Small" })
      .getByRole("radio", { name: "3.5 stars" })
      .tap();
    await expect(
      page
        .getByRole("group", { name: "Small" })
        .getByRole("radio", { name: "3.5 stars" }),
    ).toBeChecked();
  });
});

test("centered stars stay still while the pointer walks over them", async ({
  page,
}) => {
  await page.goto(story("atoms-rating--half-stars"));
  await page.addStyleTag({ content: ".frog-story { text-align: center }" });
  const stars = page.locator(".frog-rating__option");
  const lefts = async () => (await stars.first().boundingBox())!.x;
  const before = await lefts();

  for (const index of [0, 1, 2, 3, 4]) {
    const box = (await stars.nth(index).boundingBox())!;
    for (const part of [0.25, 0.75]) {
      await page.mouse.move(box.x + box.width * part, box.y + 10);
      expect(await lefts()).toBe(before);
    }
  }
});
