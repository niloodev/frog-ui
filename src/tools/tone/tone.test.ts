import { describe, expect, it } from "vitest";

import { toneClass, toneStyle } from "./tone";

describe("tone", () => {
  it("names the class of a tone", () => {
    expect(toneClass("danger")).toBe("frog-tone-danger");
  });

  it("turns any color into the tone and keeps the style it had", () => {
    expect(toneStyle(undefined, { width: 10 })).toEqual({ width: 10 });
    expect(toneStyle("#a06bff", { width: 10 })).toEqual({
      "--frog-tone": "#a06bff",
      width: 10,
    });
  });
});
