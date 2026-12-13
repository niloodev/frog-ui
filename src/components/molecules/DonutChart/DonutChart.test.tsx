import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";

import { DonutChart } from "./DonutChart";
import { fewParts } from "./DonutChart.utils";

const part = (label: string, value: number) => ({ label, value });

it("puts the smallest parts together, and leaves the table whole", () => {
  const parts = [1, 50, 40, 30, 2, 20, 3].map((value) =>
    part(`of ${value}`, value),
  );

  expect(
    fewParts(parts, "Others").map(({ label, value }) => [label, value]),
  ).toEqual([
    ["of 50", 50],
    ["of 40", 40],
    ["of 30", 30],
    ["of 20", 20],
    ["Others", 6],
  ]);

  render(<DonutChart title="Titles" parts={parts} />);
  expect(screen.getAllByRole("rowheader")).toHaveLength(7);
});

it("shows the total, and one part while someone points at it", () => {
  const { container } = render(
    <DonutChart
      title="Titles"
      totalLabel="titles"
      parts={[part("Film", 1), part("Series", 299), part("Nothing", 0)]}
    />,
  );
  const total = container.querySelector(".frog-chart__total")!;
  expect(total).toHaveTextContent("300titles");
  expect(container.querySelectorAll("circle")).toHaveLength(2);
  expect(container.querySelector(".frog-chart__parts")).toHaveTextContent(
    "Film<1%",
  );

  fireEvent.pointerEnter(container.querySelectorAll("circle")[1]!);
  expect(total).toHaveTextContent("299Series");
});

it("has nothing to draw when every part is zero", () => {
  render(<DonutChart title="Titles" parts={[part("Film", 0)]} />);

  expect(screen.getByText("Nothing to draw yet")).toBeVisible();
});

it("reads each part with the arrow keys", async () => {
  const { container } = render(
    <DonutChart
      title="Titles"
      formatValue={(value) => `${value} h`}
      parts={[part("Film", 2), part("Series", 6), part("Book", 2)]}
    />,
  );

  screen.getByRole("group", { name: /^Titles/ }).focus();
  await userEvent.keyboard("{ArrowLeft}");
  expect(screen.getByRole("status")).toHaveTextContent("Book, 2 h, 20%");
  await userEvent.keyboard("{Home}");

  expect(screen.getByRole("status")).toHaveTextContent("Film, 2 h, 20%");
  expect(container.querySelector(".frog-chart__total")).toHaveTextContent(
    "2 hFilm",
  );
});

it("keeps the part a finger chose after the finger leaves", () => {
  const { container } = render(
    <DonutChart title="Titles" parts={[part("Film", 2), part("Series", 8)]} />,
  );
  const whole = screen.getByRole("group", { name: /^Titles/ });

  fireEvent.pointerEnter(container.querySelectorAll("circle")[0]!);
  fireEvent.pointerLeave(whole, { pointerType: "touch" });
  expect(container.querySelector(".frog-chart__total")).toHaveTextContent(
    "2Film",
  );

  fireEvent.pointerLeave(whole, { pointerType: "mouse" });
  expect(container.querySelector(".frog-chart__total")).toHaveTextContent(
    "10total",
  );
});
