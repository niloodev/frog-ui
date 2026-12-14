import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { SegmentedControl } from "./SegmentedControl";

const items = [
  { value: "media", label: "Media" },
  { value: "games", label: "Games" },
] as const;

describe("SegmentedControl", () => {
  it("starts on the first item and moves with the arrows", async () => {
    const onValueChange = vi.fn();
    render(
      <SegmentedControl
        label="Library"
        items={items}
        onValueChange={onValueChange}
      />,
    );
    expect(screen.getByRole("radiogroup", { name: "Library" })).toBeVisible();
    expect(screen.getByRole("radio", { name: "Media" })).toBeChecked();

    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}");

    expect(screen.getByRole("radio", { name: "Games" })).toBeChecked();
    expect(onValueChange).toHaveBeenCalledWith("games");
  });

  it("goes back to the start when the form is reset", async () => {
    render(
      <form aria-label="Filter">
        <SegmentedControl label="Library" name="kind" items={items} />
        <button type="reset">Reset</button>
      </form>,
    );
    const form = screen.getByRole<HTMLFormElement>("form");
    await userEvent.click(screen.getByRole("radio", { name: "Games" }));
    expect(new FormData(form).get("kind")).toBe("games");

    await userEvent.click(screen.getByRole("button", { name: "Reset" }));

    expect(screen.getByRole("radio", { name: "Media" })).toBeChecked();
    expect(new FormData(form).get("kind")).toBe("media");
  });

  it("shows the name of an item that is only an icon, on hover and focus", () => {
    render(
      <SegmentedControl
        label="View"
        items={[
          { value: "grid", label: "Grid", icon: <svg />, iconOnly: true },
          { value: "list", label: "List", icon: <svg />, iconOnly: true },
        ]}
      />,
    );

    expect(screen.getByRole("radio", { name: "Grid" })).toBeInTheDocument();
    expect(screen.getAllByRole("tooltip", { hidden: true })).toHaveLength(2);
    expect(
      screen
        .getAllByRole("tooltip", { hidden: true })
        .map((tip) => tip.textContent),
    ).toEqual(["Grid", "List"]);
  });

  it("shows the name of an icon item when the keyboard reaches it", async () => {
    render(
      <SegmentedControl
        label="View"
        items={[
          { value: "grid", label: "Grid", icon: <svg />, iconOnly: true },
          { value: "list", label: "List", icon: <svg />, iconOnly: true },
        ]}
      />,
    );

    await userEvent.tab();
    expect(screen.getByRole("radio", { name: "Grid" })).toHaveFocus();
    expect(await screen.findByRole("tooltip")).toHaveTextContent("Grid");
  });
});
