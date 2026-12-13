import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { LineChart } from "./LineChart";
import { drawRun, roundScale, runsOf } from "./LineChart.utils";

const series = [
  { label: "Ines", values: [1, null, 3] },
  { label: "Otto", values: [4, 5, 6] },
];
const show = () =>
  render(
    <LineChart
      title="Hours"
      categories={["Mon", "Tue", "Wed"]}
      series={series}
      formatValue={(value) => `${value} h`}
    />,
  );
const cells = () =>
  within(screen.getByRole("table", { name: "Hours" }))
    .getAllByRole("row")
    .map((row) => row.textContent);

describe("LineChart", () => {
  afterEach(() => void vi.restoreAllMocks());

  it("always carries its numbers as a table, and shows it when asked", async () => {
    show();
    expect(screen.getByRole("figure", { name: "Hours" })).toBeVisible();
    expect(cells()).toEqual(["InesOtto", "Mon1 h4 h", "Tue-5 h", "Wed3 h6 h"]);

    await userEvent.click(
      screen.getByRole("button", { name: "Show as a table" }),
    );
    expect(screen.queryByRole("group")).toBeNull();
    expect(cells()).toHaveLength(4);
    expect(
      screen.getByRole("button", { name: "Show as a chart" }),
    ).toHaveFocus();
  });

  it("reads each point with the arrow keys", async () => {
    show();

    screen.getByRole("group", { name: /^Hours/ }).focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("status")).toHaveTextContent("Mon1 h Ines4 h Otto");
    await userEvent.keyboard("{End}{ArrowLeft}");
    expect(screen.getByRole("status")).toHaveTextContent("Tue- Ines5 h Otto");
    await userEvent.keyboard("{Escape}");
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
  });

  it("keeps the reading of a finger until a touch outside", () => {
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue(
      new DOMRect(0, 0, 300, 100),
    );
    show();
    const field = screen.getByRole("group", { name: /^Hours/ });
    const tip = () => document.querySelector(".frog-chart__tip");

    fireEvent.pointerDown(field, { pointerType: "touch", clientX: 250 });
    expect(tip()).toHaveTextContent("Wed3 h Ines6 h Otto");
    fireEvent.pointerLeave(field, { pointerType: "touch" });
    expect(tip()).toBeInTheDocument();

    fireEvent.pointerDown(document.body);
    expect(tip()).toBeNull();
  });

  it("says when there is nothing to draw", () => {
    render(<LineChart title="Hours" categories={["Mon"]} series={[]} />);

    expect(screen.getByText("Nothing to draw yet")).toBeVisible();
    expect(screen.queryByRole("button")).toBeNull();
  });
});

describe("the scale", () => {
  it.each([
    [[12, 47], undefined, [0, 15, 30, 45, 60]],
    [[435, 319, 176], undefined, [0, 150, 300, 450]],
    [[-8, 22], undefined, [-8, 0, 8, 16, 24]],
    [[0.1, 0.35], undefined, [0, 0.1, 0.2, 0.3, 0.4]],
    [[96, 99], 95, [95, 96, 97, 98, 99]],
    [[0, 0], undefined, [0, 1]],
    [[], undefined, [0, 1]],
    [[5, Number.NaN, Infinity], undefined, [0, 1.5, 3, 4.5, 6]],
  ])("holds %j from %j with %j", (values, least, ticks) => {
    expect(roundScale(values, least).ticks).toEqual(ticks);
  });
});

describe("the line", () => {
  const scale = { min: 0, max: 10 };

  it("stops at the holes", () => {
    const runs = runsOf([0, 10, null, 5], scale);

    expect(runs.map((run) => run.length)).toEqual([2, 1]);
    expect(runs[0]).toEqual([
      { x: 12.5, y: 100 },
      { x: 37.5, y: 0 },
    ]);
  });

  it("holds each value in steps", () => {
    const [run] = runsOf([0, 10], scale);

    expect(drawRun(run!, "straight")).toBe("M25 100L75 0");
    expect(drawRun(run!, "step")).toBe("M25 100H75V0");
  });
});

it("holds three hundred thousand points without running out of stack", () => {
  const values = Array.from({ length: 300_000 }, (_, index) => index % 97);

  expect(roundScale(values).max).toBe(100);
});
