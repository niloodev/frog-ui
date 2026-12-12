import { expect, it } from "vitest";

import * as frog from "./index";

it("only exposes components and the two public hooks", () => {
  const helpers = Object.keys(frog).filter((name) => !/^[A-Z]/.test(name));

  expect(helpers.toSorted()).toEqual(["useClipboard", "useInView"]);
});
