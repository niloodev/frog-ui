import { expect, it } from "vitest";

import { clamp } from "./clamp";

it.each([
  [-1, undefined, undefined, 0],
  [0.4, undefined, undefined, 0.4],
  [9, 2, 4, 4],
])("holds %d between %j and %j", (value, least, most, expected) => {
  expect(clamp(value, least, most)).toBe(expected);
});
