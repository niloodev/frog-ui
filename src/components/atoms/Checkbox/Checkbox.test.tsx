import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";

import { Checkbox } from "./Checkbox";

describe("Checkbox", () => {
  it("toggles with the space key and keeps the description apart", async () => {
    const onCheckedChange = vi.fn();
    render(
      <Checkbox
        label="Autosave"
        description="Every five minutes"
        onCheckedChange={onCheckedChange}
      />,
    );
    const box = screen.getByRole("checkbox");
    await userEvent.tab();
    await userEvent.keyboard(" ");

    expect(box).toBeChecked();
    expect(box).toHaveAccessibleDescription("Every five minutes");
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it("can be indeterminate and still forwards the ref", () => {
    const ref = createRef<HTMLInputElement>();
    render(<Checkbox label="All saves" indeterminate ref={ref} />);

    expect(screen.getByRole("checkbox")).toBePartiallyChecked();
    expect(ref.current).toBe(screen.getByRole("checkbox"));
  });

  it("is named by its label alone, and keeps a name given by aria-label", () => {
    render(
      <>
        <Checkbox label="Remember me" description="For thirty days" />
        <Checkbox label="Terms" aria-label="Accept the terms" />
      </>,
    );

    expect(
      screen.getByRole("checkbox", { name: "Remember me" }),
    ).toHaveAccessibleDescription("For thirty days");
    expect(
      screen.getByRole("checkbox", { name: "Accept the terms" }),
    ).toBeVisible();
  });
});
