// @vitest-environment node
import { readFileSync } from "node:fs";

import { expect, it } from "vitest";

import { LEAVING } from "./Toaster.constants";
import { toast, toasts } from "./Toaster.store";

it("keeps nothing in the memory of a server", () => {
  expect(toast("Hello, Ines")).toBe(0);
  expect(toasts.read()).toEqual([]);
});

it("takes a message away when its motion ends", () => {
  const styles = readFileSync(
    `${import.meta.dirname}/Toaster.styles.css`,
    "utf8",
  );
  const tokens = readFileSync("src/styles/tokens/effects.css", "utf8");
  const leaving = /\.frog-toast\[data-leaving\] \{([^}]*)\}/.exec(styles)![1];

  expect(leaving).toContain("transition-duration: var(--frog-dur-med)");
  expect(tokens).toContain(`--frog-dur-med: ${LEAVING}ms;`);
});
