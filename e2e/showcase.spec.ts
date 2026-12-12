import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const SHOWCASE = "http://localhost:5181";

test("the showcase is accessible", async ({ page }) => {
  await page.goto(SHOWCASE);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const { violations } = await new AxeBuilder({ page }).analyze();

  expect(violations.map((violation) => violation.id)).toEqual([]);
});

for (const width of [320, 768, 1280]) {
  test(`the showcase has no horizontal overflow at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto(SHOWCASE);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}
