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
});
