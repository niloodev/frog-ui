import { expect, it } from "vitest";

import { tracePixels } from "./pixels";

it("joins neighbors into one run per row", () => {
  expect(tracePixels(["##.#", "...#"], "#")).toBe(
    "M0 0h2v1h-2zM3 0h1v1h-1zM3 1h1v1h-1z",
  );
});

it("is empty when the pixel never appears", () => {
  expect(tracePixels(["...."], "#")).toBe("");
});
