import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

const SHOWCASE = "http://localhost:5181/";
const story = (id: string) =>
  `http://localhost:6106/iframe.html?id=${id}&viewMode=story&globals=a11y.manual:!true`;

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  page.on("pageerror", (error) => {
    throw error;
  });
});

/** 400 x 200: the left half is red and the right half is blue. */
const halves = (page: Page) =>
  page.evaluate(async () => {
    const canvas = document.createElement("canvas");
    canvas.width = 400;
    canvas.height = 200;
    const pen = canvas.getContext("2d")!;
    pen.fillStyle = "#ff0000";
    pen.fillRect(0, 0, 200, 200);
    pen.fillStyle = "#0000ff";
    pen.fillRect(200, 0, 200, 200);
    const blob = await new Promise<Blob>((done) =>
      canvas.toBlob((made) => done(made!)),
    );
    return [...new Uint8Array(await blob.arrayBuffer())];
  });

/** Color in the middle of each side of the file held by the field. */
const heldColors = (page: Page) =>
  page.evaluate(async () => {
    const field = document.querySelector<HTMLInputElement>("input[type=file]")!;
    const picture = await createImageBitmap(field.files![0]!);
    const canvas = document.createElement("canvas");
    canvas.width = picture.width;
    canvas.height = picture.height;
    const pen = canvas.getContext("2d")!;
    pen.drawImage(picture, 0, 0);
    const at = (x: number, y: number) => {
      const [red, , blue] = pen.getImageData(
        Math.floor(x * (picture.width - 1)),
        Math.floor(y * (picture.height - 1)),
        1,
        1,
      ).data;
      return red! > blue! ? "red" : "blue";
    };
    return {
      size: [picture.width, picture.height],
      left: at(0, 0.5),
      right: at(1, 0.5),
      top: at(0.5, 0),
      bottom: at(0.5, 1),
    };
  });

test("the cut picture is the one behind the window", async ({ page }) => {
  await page.goto(story("molecules-imagecropper--default"));
  await page.locator("input[type=file]").setInputFiles({
    name: "halves.png",
    mimeType: "image/png",
    buffer: Buffer.from(await halves(page)),
  });
  const stage = page.getByRole("application");
  await expect(stage).toBeFocused();

  await page.getByRole("button", { name: "Use it" }).click();
  await expect(page.getByText(/^200 x 200/)).toBeVisible();
  expect(await heldColors(page)).toMatchObject({
    size: [200, 200],
    left: "red",
    right: "blue",
  });

  await page.getByRole("button", { name: "Adjust" }).click();
  await page.getByRole("button", { name: "Turn to the right" }).click();
  await page.getByRole("button", { name: "Use it" }).click();
  await expect(page.getByRole("button", { name: "Adjust" })).toBeFocused();
  expect(await heldColors(page)).toMatchObject({ top: "red", bottom: "blue" });

  await page.getByRole("button", { name: "Adjust" }).click();
  await page.getByRole("button", { name: "Turn to the right" }).click();
  const box = (await stage.boundingBox())!;
  await page.mouse.move(box.x + 100, box.y + 100);
  await page.mouse.down();
  await page.mouse.move(box.x + 400, box.y + 100, { steps: 4 });
  await page.mouse.up();
  await page.getByRole("button", { name: "Use it" }).click();
  await expect(page.getByRole("button", { name: "Adjust" })).toBeFocused();
  expect(await heldColors(page)).toMatchObject({ left: "blue", right: "blue" });
});

test("a picture that came ready is cut again", async ({ page }) => {
  await page.goto(story("molecules-imagecropper--ready-to-adjust"));

  await page.getByRole("button", { name: "Adjust" }).click();
  await expect(page.getByRole("application")).toBeFocused();
  await page.getByRole("button", { name: "Use it" }).click();

  await expect(page.getByText(/^\d+ x \d+/)).toBeVisible();
  const held = await heldColors(page);
  expect(held.size[0]! / held.size[1]!).toBeCloseTo(16 / 9, 1);
});

test("a compact cropper keeps every action named and reachable", async ({
  page,
}) => {
  await page.goto(story("molecules-imagecropper--compact-with-picture"));
  await expect(page.getByRole("button", { name: "Adjust" })).toBeVisible();
  await page.keyboard.press("Tab");

  await expect(page.getByRole("button", { name: "Adjust" })).toBeFocused();
  await expect(page.getByRole("tooltip")).toHaveText("Adjust");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Change" })).toBeFocused();
});

test("a row opens as a link from a press anywhere on it, or with Enter", async ({
  page,
}) => {
  await page.goto(story("organisms-datatable--opens-links"));
  const otto = page.getByRole("row", { name: /Otto 2/ });

  await otto.getByRole("cell", { name: "Low tide" }).click();
  await expect(page).toHaveURL(/#frog-1$/);

  await page.getByRole("link", { name: "Bea 3" }).focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#frog-2$/);
});

test("a virtual row opens too, with its box and Tab as before", async ({
  page,
}) => {
  await page.goto(story("organisms-datatable--opens-virtual-rows"));
  const box = page.getByRole("checkbox", { name: "Select Otto 2" });

  await box.click();
  await expect(box).toBeChecked();
  await expect(page).not.toHaveURL(/#frog-1$/);
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Otto 2" })).toBeFocused();

  await page.getByRole("row", { name: /Bea 3/ }).getByText("Awake").click();
  await expect(page).toHaveURL(/#frog-2$/);
});

test("a long name is cut and the other columns stay in place", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(story("organisms-datatable--narrow-columns"));
  const region = page.getByRole("region", { name: "Frogs of the pond" });

  const fits = await region.evaluate(
    (box) => box.scrollWidth <= box.clientWidth + 1,
  );
  expect(fits).toBe(true);
  await expect(page.getByRole("rowheader").nth(1)).toHaveAttribute(
    "title",
    /who sings every night/,
  );
});

test("a color is picked by hand, and the popup gives the focus back", async ({
  page,
}) => {
  await page.goto(story("molecules-colorpicker--default"));
  const field = page.getByRole("textbox", { name: "Phosphor" });
  const open = page.getByRole("button", { name: "Open the colors" });

  await open.click();
  const box = (await page
    .getByRole("slider", { name: "Shade" })
    .boundingBox())!;
  await page.mouse.move(box.x + 40, box.y + 40);
  await page.mouse.down();
  await page.mouse.move(box.x - 50, box.y - 50, { steps: 4 });
  await page.mouse.up();
  await expect(field).toHaveValue("#ffffff");

  await page.getByRole("button", { name: "#5b9cff" }).click();
  await expect(field).toHaveValue("#5b9cff");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(open).toBeFocused();
});

test("a thousand rows sort and choose without a hitch", async ({ page }) => {
  await page.goto(story("organisms-datatable--thousand"));
  await expect(page.getByRole("row")).toHaveCount(1001);

  const wait = (act: string) =>
    page.evaluate(
      (selector) =>
        new Promise<number>((done) => {
          const start = performance.now();
          document.querySelector<HTMLElement>(selector)!.click();
          requestAnimationFrame(() =>
            setTimeout(() => done(performance.now() - start)),
          );
        }),
      act,
    );
  expect(await wait("tbody input")).toBeLessThan(200);
  expect(await wait(".frog-table__sort")).toBeLessThan(1000);
  await expect(page.getByText("1 selected")).toBeVisible();
});

test("the names of the columns stay while the rows go by", async ({ page }) => {
  await page.goto(story("organisms-datatable--thousand"));
  const table = page.getByRole("region", { name: "Frogs of the pond" });

  await table.evaluate((element) => element.scrollTo(0, 5000));

  await expect(
    page.getByRole("columnheader", { name: "Grams" }),
  ).toBeInViewport();
});

test("a chart tells its numbers to the pointer and as a table", async ({
  page,
}) => {
  await page.goto(story("molecules-linechart--many"));
  const plot = page.getByRole("group", { name: /^Hours in the pond/ });
  const box = (await plot.boundingBox())!;

  await page.mouse.move(box.x + box.width / 24, box.y + 40);
  await expect(page.locator(".frog-chart__tip")).toContainText("Jan");
  await expect(page.locator(".frog-chart__tip")).toContainText("12 h Ines");

  await page.getByRole("button", { name: "Show as a table" }).click();
  await expect(
    page.getByRole("table", { name: "Hours in the pond" }),
  ).toBeVisible();
  await expect(plot).toBeHidden();
});

test("the records follow the folder, and a removal can be undone", async ({
  page,
}) => {
  await page.goto(SHOWCASE);
  await page.getByRole("radio", { name: "Records", exact: true }).check();
  const screens = page.locator("#screens");

  await screens.getByRole("treeitem", { name: "films" }).click();
  await expect(
    screens.getByRole("table", { name: "Saves in films" }),
  ).toBeVisible();

  const films = (count: number) =>
    expect(
      screens.getByRole("treeitem", { name: `films ${count}`, exact: true }),
    ).toBeVisible();

  await screens.getByRole("checkbox", { name: /^Select every/ }).check();
  await screens.getByRole("button", { name: "Remove" }).click();
  await films(7);
  await screens.getByRole("checkbox", { name: /^Select every/ }).check();
  await screens.getByRole("button", { name: "Remove" }).click();
  await expect(screens.getByText("Nothing left here")).toBeVisible();

  const undo = page.getByRole("button", { name: "Undo" });
  await undo.last().click();
  await films(7);
  await expect(undo).toHaveCount(1);
  await undo.click();
  await films(17);
});

test("a hundred thousand rows scroll, sort and keep the focus", async ({
  page,
}) => {
  await page.goto(story("organisms-datatable--hundred-thousand"));
  const table = page.getByRole("table");
  await expect(table).toHaveAttribute("aria-rowcount", "100001");
  expect(await page.locator("tbody tr").count()).toBeLessThan(80);

  const check = page.getByRole("checkbox", { name: "Select Otto 2" });
  await check.focus();
  await page
    .getByRole("region", { name: "Every frog that ever lived here" })
    .evaluate((box) => box.scrollTo(0, box.scrollHeight));
  await expect(
    page.getByRole("rowheader", { name: "Eva 100000" }),
  ).toBeVisible();
  await expect(check).toBeFocused();

  await page.keyboard.press("Space");
  await expect(page.getByText("1 selected")).toBeVisible();
  const sorted = await page.evaluate(
    () =>
      new Promise<number>((done) => {
        const start = performance.now();
        document.querySelector<HTMLElement>(".frog-table__sort")!.click();
        requestAnimationFrame(() =>
          setTimeout(() => done(performance.now() - start)),
        );
      }),
  );
  expect(sorted).toBeLessThan(1500);
});

test("the last virtual row is counted, and Tab leaves the table from it", async ({
  page,
}) => {
  await page.goto(story("organisms-datatable--opens-virtual-rows"));
  const region = page.getByRole("region").first();
  await expect(page.getByRole("link", { name: "Otto 2" })).toBeVisible();

  await region.evaluate((box) => box.scrollTo(0, box.scrollHeight));
  await expect(page.getByText(/to 10,000 of 10,000$/)).toBeVisible();
  const last = page.locator('[data-row-index="9999"]');
  const heights = await page
    .locator("[data-row-index]")
    .evaluateAll((rows) => [
      ...new Set(rows.map((row) => row.getBoundingClientRect().height)),
    ]);
  expect(heights).toHaveLength(1);

  await last.getByRole("link").focus();
  await page.keyboard.press("Tab");

  const isInside = await region.evaluate((box) =>
    box.contains(document.activeElement),
  );
  expect(isInside).toBe(false);
});

test("a long title of a card that opens stops at three lines beside an action", async ({
  page,
}) => {
  await page.goto(story("molecules-postercard--with-action"));
  const title = page.locator(".frog-poster__title");
  await expect(title).toBeVisible();

  const lines = await title.evaluate(
    (element) =>
      element.getBoundingClientRect().height /
      parseFloat(getComputedStyle(element).lineHeight),
  );
  expect(lines).toBeCloseTo(3, 1);
});
