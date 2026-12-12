import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Calendar } from "./Calendar";
import { addMonths, isDay, weeksOf } from "./Calendar.utils";

const chosenDay = () =>
  screen
    .getAllByRole("gridcell", { selected: true })
    .map((cell) => cell.textContent);

describe("Calendar", () => {
  it("walks by day, week and month, and chooses with Enter", async () => {
    const onValueChange = vi.fn();
    render(
      <Calendar
        label="Release day"
        defaultValue="2026-01-31"
        onValueChange={onValueChange}
      />,
    );
    for (let key = 0; key < 6; key++) await userEvent.tab();
    expect(
      screen.getByRole("button", { name: "Saturday, January 31, 2026" }),
    ).toHaveFocus();

    await userEvent.keyboard("{PageDown}");
    expect(screen.getByText("February 2026")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Saturday, February 28, 2026" }),
    ).toHaveFocus();

    await userEvent.keyboard("{ArrowRight}{ArrowDown}{Enter}");
    expect(onValueChange).toHaveBeenCalledWith("2026-03-08");
    expect(chosenDay()).toEqual(["8"]);
  });

  it("does not choose a day that is off, nor leave the limits", async () => {
    const onValueChange = vi.fn();
    render(
      <Calendar
        label="Release day"
        defaultValue="2026-12-10"
        min="2026-12-07"
        max="2026-12-23"
        isDayOff={(day) => day === "2026-12-11"}
        onValueChange={onValueChange}
      />,
    );

    await userEvent.click(
      screen.getByRole("button", { name: "Friday, December 11, 2026" }),
    );
    await userEvent.click(
      screen.getByRole("button", { name: "Saturday, December 26, 2026" }),
    );

    expect(onValueChange).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Next month" })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
  });

  it("reaches a far year in a few presses", async () => {
    const onValueChange = vi.fn();
    render(
      <Calendar
        label="Born"
        defaultValue="2026-12-12"
        onValueChange={onValueChange}
      />,
    );

    await userEvent.click(screen.getByRole("button", { name: /^December/ }));
    await userEvent.click(screen.getByRole("button", { name: /^2026, / }));
    expect(screen.getByRole("button", { name: "2026" })).toHaveFocus();
    await userEvent.keyboard("{PageUp}{PageUp}");
    await userEvent.click(screen.getByRole("button", { name: "1994" }));
    await userEvent.click(screen.getByRole("button", { name: "Mar" }));
    await userEvent.click(
      screen.getByRole("button", { name: "Monday, March 21, 1994" }),
    );

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith("1994-03-21");
  });

  it("goes back to the days and the first value with the form", async () => {
    render(
      <form>
        <Calendar label="Visit" defaultValue="2026-12-12" />
        <button type="reset">Undo</button>
      </form>,
    );

    await userEvent.click(screen.getByRole("button", { name: /^December/ }));
    await userEvent.click(screen.getByRole("button", { name: /^2026, / }));
    await userEvent.click(screen.getByRole("button", { name: "2024" }));
    await userEvent.click(screen.getByRole("button", { name: "Undo" }));

    expect(screen.getByText("December 2026")).toBeInTheDocument();
    expect(screen.getByRole("grid")).toBeInTheDocument();
  });

  it("stays alive with a year of two digits", async () => {
    render(<Calendar label="Visit" defaultValue="0026-12-12" />);

    await userEvent.click(screen.getByRole("button", { name: /^December/ }));
    await userEvent.click(screen.getByRole("button", { name: /^26, / }));
    expect(screen.getByRole("button", { name: "26" })).toHaveFocus();
    await userEvent.keyboard("{PageUp}{PageUp}{PageUp}");

    expect(screen.getByRole("button", { name: "1" })).toBeInTheDocument();
  });

  it("follows a value that changes from outside", async () => {
    const { rerender } = render(<Calendar label="Visit" value="2026-12-12" />);

    await userEvent.click(screen.getByRole("button", { name: "Next month" }));
    expect(screen.getByText("January 2027")).toBeInTheDocument();
    rerender(<Calendar label="Visit" value="2025-03-05" />);

    expect(screen.getByText("March 2025")).toBeInTheDocument();
  });

  it("leaves the focus on the key that turns the years", async () => {
    render(<Calendar label="Visit" defaultValue="2026-12-12" />);

    await userEvent.click(screen.getByRole("button", { name: /^December/ }));
    const next = screen.getByRole("button", { name: "Next year" });
    next.focus();
    await userEvent.keyboard("{Enter}{Enter}");

    expect(next).toHaveFocus();
    expect(screen.getByText("2028")).toBeInTheDocument();
  });

  it("takes nothing while disabled", async () => {
    const onValueChange = vi.fn();
    render(
      <Calendar
        disabled
        label="Visit"
        defaultValue="2026-12-12"
        onValueChange={onValueChange}
      />,
    );

    await userEvent.click(
      screen.getByRole("button", { name: "Friday, December 18, 2026" }),
    );
    await userEvent.click(screen.getByRole("button", { name: "Next month" }));

    expect(onValueChange).not.toHaveBeenCalled();
    expect(screen.getByText("December 2026")).toBeInTheDocument();
  });

  it("keeps far years out of the limits", async () => {
    render(
      <Calendar
        label="Visit"
        defaultValue="2026-12-12"
        min="2026-10-05"
        max="2027-02-01"
      />,
    );

    await userEvent.click(screen.getByRole("button", { name: /^December/ }));
    await userEvent.click(screen.getByRole("button", { name: /^2026, / }));
    expect(screen.getByRole("button", { name: "2025" })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
    await userEvent.click(screen.getByRole("button", { name: "2027" }));
    expect(screen.getByRole("button", { name: "Feb" })).not.toHaveAttribute(
      "aria-disabled",
    );
    expect(screen.getByRole("button", { name: "Mar" })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
  });

  it("speaks the language it is told to", () => {
    render(<Calendar label="Dia" locale="pt-BR" defaultValue="2026-12-12" />);

    expect(screen.getByText("dezembro de 2026")).toBeInTheDocument();
    expect(
      screen.getAllByRole("columnheader").map((cell) => cell.textContent),
    ).toEqual(["dom", "seg", "ter", "qua", "qui", "sex", "sáb"]);
  });
});

describe("dates", () => {
  it.each([
    ["2024-02-29", 12, "2025-02-28"],
    ["2026-01-31", 1, "2026-02-28"],
    ["2026-01-15", -1, "2025-12-15"],
  ])("%s plus %i months is %s", (day, count, expected) => {
    expect(addMonths(day, count)).toBe(expected);
  });

  it("only takes real days", () => {
    expect(isDay("2026-02-30")).toBe(false);
    expect(isDay("12/12/2026")).toBe(false);
    expect(isDay("2026-02-28")).toBe(true);
  });

  it("draws six weeks, starting on the right day", () => {
    const weeks = weeksOf("2026-12", 1);

    expect(weeks).toHaveLength(6);
    expect(weeks[0]![0]).toBe("2026-11-30");
  });
});
