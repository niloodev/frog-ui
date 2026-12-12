import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Textarea } from "./Textarea";

describe("Textarea", () => {
  it("counts what is typed and ties the message", async () => {
    const onValueChange = vi.fn();
    render(
      <Textarea
        label="Notes"
        hint="Be brief"
        showCount
        maxLength={20}
        onValueChange={onValueChange}
      />,
    );
    const field = screen.getByRole("textbox", { name: "Notes" });

    await userEvent.type(field, "ribbit");

    expect(screen.getByText("6 / 20")).toBeInTheDocument();
    expect(field).toHaveAccessibleDescription("Be brief");
    expect(onValueChange).toHaveBeenLastCalledWith("ribbit");
  });

  it("counts a value owned by the parent", () => {
    render(<Textarea label="Notes" showCount value="pond" readOnly />);

    expect(screen.getByText("4")).toBeInTheDocument();
  });

  it("counts again from the start when the form is reset", async () => {
    render(
      <form>
        <Textarea label="Notes" showCount />
        <button type="reset">Undo</button>
      </form>,
    );

    await userEvent.type(screen.getByRole("textbox"), "ribbit");
    await userEvent.click(screen.getByRole("button", { name: "Undo" }));

    expect(screen.getByText("0")).toBeInTheDocument();
  });
});
