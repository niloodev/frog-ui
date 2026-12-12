import { expect, it } from "vitest";

import { initialsOf } from "./initials";

it.each([
  ["Ada Lovelace", "AL"],
  ["ada king lovelace", "AL"],
  ["frog", "FR"],
  ["  ", "?"],
  ["Élodie", "ÉL"],
])("initials of %j are %s", (name, expected) => {
  expect(initialsOf(name)).toBe(expected);
});
