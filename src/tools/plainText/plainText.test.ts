import { expect, it } from "vitest";

import { plainText } from "./plainText";

it("drops accents and capitals, and keeps the rest", () => {
  expect(plainText("São Tomé, Nº 4")).toBe("sao tome, nº 4");
});
