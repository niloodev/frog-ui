import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";

import { Stack } from "./Stack";

it("takes the element, the gap and extra styles", () => {
  render(
    <Stack as="ul" gap={2} style={{ width: 200 }}>
      <li>One</li>
    </Stack>,
  );
  const list = screen.getByRole("list");

  expect(list.style.getPropertyValue("--frog-stack-gap")).toBe(
    "var(--frog-space-2)",
  );
  expect(list).toHaveStyle({ width: "200px" });
});
