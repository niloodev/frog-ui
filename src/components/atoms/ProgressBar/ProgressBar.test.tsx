import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ProgressBar } from "./ProgressBar";
import { litSegments, percentOf } from "./ProgressBar.utils";

describe("ProgressBar", () => {
  it("exposes its name, percentage and text", () => {
    render(
      <ProgressBar
        label="Episodes"
        value={6}
        max={24}
        valueText="6 / 24 eps"
      />,
    );
    const bar = screen.getByRole("progressbar", { name: "Episodes" });

    expect(bar).toHaveAttribute("aria-valuenow", "25");
    expect(bar).toHaveAttribute("aria-valuetext", "6 / 24 eps");
  });

  it("has no value while the total is unknown", () => {
    render(<ProgressBar aria-label="Scanning" />);

    expect(screen.getByRole("progressbar")).not.toHaveAttribute(
      "aria-valuenow",
    );
  });

  it.each([
    [5, 0, 0],
    [30, 24, 100],
    [-3, 24, 0],
    [Number.NaN, 24, 0],
  ])("%d of %d is %d%%", (value, max, expected) => {
    expect(percentOf(value, max)).toBe(expected);
  });

  it.each([
    [0, 0],
    [1, 1],
    [50, 10],
    [99.9, 19],
    [100, 20],
  ])("%d%% lights %d of 20 cells", (percent, expected) => {
    expect(litSegments(percent, 20)).toBe(expected);
  });
});
