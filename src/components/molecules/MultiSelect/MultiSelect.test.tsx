import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { MultiSelect } from "./MultiSelect";

const options = ["Console", "Handheld", "Arcade"];

describe("MultiSelect", () => {
  it("adds many without closing, and takes them out", async () => {
    const onValueChange = vi.fn();
    render(
      <MultiSelect
        label="Systems"
        options={options}
        onValueChange={onValueChange}
      />,
    );
    const field = screen.getByRole("combobox", { name: "Systems" });

    await userEvent.type(field, "arc{Enter}");
    await userEvent.click(screen.getByRole("option", { name: "Console" }));
    expect(onValueChange).toHaveBeenLastCalledWith(["Arcade", "Console"]);
    expect(screen.getByRole("option", { name: "Arcade" })).toHaveAttribute(
      "aria-selected",
      "true",
    );

    await userEvent.click(
      screen.getByRole("button", { name: "Remove Arcade" }),
    );
    expect(onValueChange).toHaveBeenLastCalledWith(["Console"]);

    await userEvent.type(field, "{Backspace}");
    expect(onValueChange).toHaveBeenLastCalledWith([]);
  });

  it("stops at the limit and sends every choice", async () => {
    render(
      <form aria-label="Filter">
        <MultiSelect
          label="Systems"
          name="system"
          options={options}
          max={2}
          defaultValue={["Console", "Arcade"]}
        />
      </form>,
    );

    await userEvent.click(screen.getByRole("combobox"));
    expect(screen.getByRole("combobox")).toHaveAccessibleDescription(
      "2 at most. Remove one to add another.",
    );
    expect(screen.getByRole("option", { name: "Handheld" })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
    await userEvent.click(screen.getByRole("option", { name: "Handheld" }));

    const form = screen.getByRole<HTMLFormElement>("form");
    expect(new FormData(form).getAll("system")).toEqual(["Console", "Arcade"]);
    expect(screen.getByText("2 / 2")).toBeInTheDocument();
  });
});
