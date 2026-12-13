import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";

import { Sparkline } from "./Sparkline";

it.each([
  [[0, 10, 5], "M0 100L50 0L100 50"],
  [[4, 4], "M0 50L100 50"],
])("draws %j from corner to corner", (values, line) => {
  render(<Sparkline label="Hours" values={values} />);

  expect(
    screen.getByRole("img", { name: "Hours" }).querySelector("path"),
  ).toHaveAttribute("d", line);
});

it("stays calm with one value, or none", () => {
  const { rerender } = render(<Sparkline label="Hours" values={[4]} />);
  expect(screen.getByRole("img").querySelector("path")).toBeNull();

  rerender(<Sparkline label="Hours" values={[]} />);
  expect(screen.getByRole("img")).toBeInTheDocument();
});
