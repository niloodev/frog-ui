import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { SearchField } from "./SearchField";

describe("SearchField", () => {
  it("clears with the button and returns the focus to the field", async () => {
    render(<SearchField aria-label="Search saves" />);
    const field = screen.getByRole("searchbox", { name: "Search saves" });
    await userEvent.type(field, "moth");

    await userEvent.click(screen.getByRole("button", { name: "Clear search" }));

    expect(field).toHaveValue("");
    expect(field).toHaveFocus();
  });

  it("clears with Escape", async () => {
    const onValueChange = vi.fn();
    render(
      <SearchField
        aria-label="Search"
        defaultValue="moth"
        onValueChange={onValueChange}
      />,
    );

    await userEvent.type(screen.getByRole("searchbox"), "{Escape}");

    expect(onValueChange).toHaveBeenCalledWith("");
  });

  it.each(["disabled", "readOnly"])("cannot be cleared while %s", (state) => {
    render(
      <SearchField
        aria-label="Search saves"
        defaultValue="moth"
        {...{ [state]: true }}
      />,
    );
    const field = screen.getByRole("searchbox");

    fireEvent.keyDown(field, { key: "Escape" });

    expect(field).toHaveValue("moth");
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});
