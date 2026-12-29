import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { expect, it } from "vitest";

import { List } from "./List";

it("is an ordered list when it counts, and an unordered one otherwise", () => {
  const ref = createRef<HTMLOListElement>();
  const { rerender } = render(<List ref={ref} marker="number" items={["A"]} />);
  expect(screen.getByRole("list").tagName).toBe("OL");
  expect(ref.current).toBe(screen.getByRole("list"));

  rerender(<List items={["A"]} />);
  expect(screen.getByRole("list").tagName).toBe("UL");
});
