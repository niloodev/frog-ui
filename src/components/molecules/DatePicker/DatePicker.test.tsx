import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { DatePicker } from "./DatePicker";

describe("DatePicker", () => {
  it("opens on the chosen day, picks and gives the focus back", async () => {
    const onValueChange = vi.fn();
    render(
      <DatePicker
        label="Release day"
        defaultValue="2026-12-12"
        onValueChange={onValueChange}
      />,
    );
    const button = screen.getByRole("button", { name: "Open the calendar" });

    await userEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByRole("button", { name: "Saturday, December 12, 2026" }),
    ).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}{Enter}");

    expect(onValueChange).toHaveBeenCalledWith("2026-12-13");
    expect(screen.getByLabelText("Release day")).toHaveValue("2026-12-13");
    expect(button).toHaveFocus();
  });

  it("closes with Escape without changing", async () => {
    render(<DatePicker label="Release day" defaultValue="2026-12-12" />);
    const button = screen.getByRole("button", { name: "Open the calendar" });
    await userEvent.click(button);

    await userEvent.keyboard("{ArrowRight}{Escape}");

    expect(screen.queryByRole("grid")).not.toBeInTheDocument();
    expect(screen.getByLabelText("Release day")).toHaveValue("2026-12-12");
    expect(button).toHaveFocus();
  });

  it("says which days fit when the one typed does not", async () => {
    render(
      <DatePicker
        label="Visit"
        min="2026-12-07"
        max="2026-12-23"
        isDayOff={(day) => day === "2026-12-09"}
      />,
    );
    const field = screen.getByLabelText("Visit");

    fireEvent.change(field, { target: { value: "2020-01-01" } });
    expect(screen.queryByRole("alert")).toBeNull();
    fireEvent.blur(field);
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Pick a day from Dec 7, 2026 to Dec 23, 2026",
    );

    fireEvent.change(field, { target: { value: "2026-12-09" } });
    expect(screen.queryByRole("alert")).toBeNull();
    fireEvent.blur(field);
    expect(screen.getByRole("alert")).toHaveTextContent("That day is not open");
  });

  it("closes from its button, and with Escape from anywhere", async () => {
    render(<DatePicker label="Release day" defaultValue="2026-12-12" />);
    const button = screen.getByRole("button", { name: "Open the calendar" });

    await userEvent.click(button);
    await userEvent.click(button);
    expect(screen.queryByRole("grid")).toBeNull();

    await userEvent.click(button);
    (document.activeElement as HTMLElement).blur();
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("grid")).toBeNull();
    expect(button).toHaveFocus();
  });
});
