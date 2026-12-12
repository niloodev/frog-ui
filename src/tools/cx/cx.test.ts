import { expect, it } from "vitest";

import { cx } from "./cx";

it("joins only truthy values", () => {
  expect(cx("a", false, undefined, null, "", "b")).toBe("a b");
});
