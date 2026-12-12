import { expect, it } from "vitest";

import * as frog from "./index";

it("only exposes components, the two public hooks and toast", () => {
  const helpers = Object.keys(frog).filter((name) => !/^[A-Z]/.test(name));

  expect(helpers.toSorted()).toEqual(["toast", "useClipboard", "useInView"]);
});
