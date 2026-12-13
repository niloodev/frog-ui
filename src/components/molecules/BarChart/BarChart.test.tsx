import { render } from "@testing-library/react";
import { expect, it } from "vitest";

import { BarChart } from "./BarChart";

const tracks = (container: HTMLElement) =>
  [...container.querySelectorAll<HTMLElement>(".frog-chart__track")].map(
    ({ style }) => [
      style.getPropertyValue("--frog-chart-from"),
      style.getPropertyValue("--frog-chart-size"),
    ],
  );

it("starts at zero, also when some go below it", () => {
  const { container } = render(
    <BarChart
      title="Grams"
      categories={["a", "b"]}
      series={[{ label: "Grams", values: [10, -10] }]}
    />,
  );

  expect(tracks(container)).toEqual([
    ["50%", "50%"],
    ["0%", "50%"],
  ]);
});

it("puts each series on the one before when stacked", () => {
  const { container } = render(
    <BarChart
      stacked
      title="Flies"
      categories={["a"]}
      series={[
        { label: "Day", values: [50] },
        { label: "Night", values: [25] },
        { label: "Dawn", values: [null] },
      ]}
    />,
  );

  expect(tracks(container)).toEqual([
    ["0%", "62.5%"],
    ["62.5%", "31.25%"],
    ["93.75%", "0%"],
  ]);
  expect(container.querySelectorAll(".frog-chart__bar")).toHaveLength(2);
});

it("writes the numbers only when there is one series", () => {
  const one = { label: "Day", values: [50] };
  const { container, rerender } = render(
    <BarChart showValues title="Flies" categories={["a"]} series={[one]} />,
  );
  expect(container.querySelector(".frog-chart__value")).toHaveTextContent("50");

  rerender(
    <BarChart
      showValues
      title="Flies"
      categories={["a"]}
      series={[one, { ...one, label: "Night" }]}
    />,
  );
  expect(container.querySelector(".frog-chart__value")).toBeNull();
});
