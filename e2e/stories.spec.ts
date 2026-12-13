import { readFileSync } from "node:fs";

import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const STORYBOOK = "http://localhost:6106";
const ACCENTS = ["green", "azure", "amber", "cyan", "magenta"];
const WIDTHS = [320, 768, 1280];

interface StoryEntry {
  id: string;
  type: string;
  tags?: string[];
}

const index = JSON.parse(
  readFileSync("storybook-static/index.json", "utf8"),
) as { entries: Record<string, StoryEntry> };
const stories = Object.values(index.entries).filter(
  (entry) => entry.type === "story",
);

for (const story of stories) {
  test(`${story.id} is accessible and fits every width`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(
      `${STORYBOOK}/iframe.html?id=${story.id}&viewMode=story&globals=a11y.manual:!true`,
    );
    const root = page.locator(".frog-story");
    await expect(root).toBeAttached();

    const moving = await page.evaluate(() =>
      document
        .getAnimations()
        .filter(
          (animation) =>
            animation.playState === "running" &&
            animation.timeline === document.timeline,
        )
        .map((animation) => {
          const timing = animation.effect?.getComputedTiming();
          const target = (animation.effect as KeyframeEffect | null)?.target;
          return {
            name:
              (animation as CSSAnimation).animationName ??
              (animation as CSSTransition).transitionProperty,
            on: target?.className.toString().split(" ")[0] ?? "",
            iterations: timing?.iterations,
            duration: Number(timing?.duration ?? 0),
          };
        })
        .filter(
          ({ iterations, duration }) =>
            iterations === Infinity || duration > 50,
        ),
    );
    expect(moving, "still moving with reduced motion").toEqual([]);

    const isHeavy = story.tags?.includes("heavy") ?? false;
    if (isHeavy) test.setTimeout(90_000);
    for (const accent of isHeavy ? ACCENTS.slice(0, 1) : ACCENTS) {
      await root.evaluate((element, value) => {
        element.dataset.accent = value;
      }, accent);
      const { violations } = await new AxeBuilder({ page })
        .disableRules(["region", "page-has-heading-one", "landmark-one-main"])
        .analyze();
      expect(
        violations.map(
          (violation) =>
            `${accent}: ${violation.id} ${violation.nodes.map((node) => node.target).join(" | ")}`,
        ),
      ).toEqual([]);
    }

    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 800 });
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      expect(overflow, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(
        0,
      );
    }

    expect(errors).toEqual([]);
  });
}
