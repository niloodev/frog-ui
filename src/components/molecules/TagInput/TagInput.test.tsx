import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { TagInput } from "./TagInput";

describe("TagInput", () => {
  it("adds with Enter and comma, without repeating", async () => {
    const onValueChange = vi.fn();
    render(<TagInput label="Tags" onValueChange={onValueChange} />);
    const field = screen.getByRole("textbox", { name: "Tags" });

    await userEvent.type(field, "puzzle{Enter}rain,PUZZLE{Enter}");

    expect(onValueChange).toHaveBeenLastCalledWith(["puzzle", "rain"]);
    expect(field).toHaveValue("PUZZLE");
  });

  it("splits a pasted list and stops at the limit", async () => {
    render(<TagInput label="Tags" max={2} accept={(tag) => tag !== "bad"} />);

    await userEvent.click(screen.getByRole("textbox"));
    await userEvent.paste("one, bad; two\nthree");

    expect(
      screen.getAllByRole("button").map((button) => button.ariaLabel),
    ).toEqual(["Remove one", "Remove two"]);
    expect(screen.getByRole("textbox")).toHaveAccessibleDescription(
      "2 at most. Remove one to add another.",
    );
  });

  it("takes the last one out with Backspace and keeps the focus", async () => {
    render(<TagInput label="Tags" defaultValue={["one", "two"]} />);
    const field = screen.getByRole("textbox");

    await userEvent.type(field, "{Backspace}");
    expect(screen.queryByText("two")).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Remove one" }));
    expect(field).toHaveFocus();
  });

  it("does not lose what was typed when leaving", async () => {
    render(
      <form aria-label="Post">
        <TagInput label="Tags" name="tag" />
      </form>,
    );

    await userEvent.type(screen.getByRole("textbox"), "pond");
    await userEvent.tab();

    const form = screen.getByRole<HTMLFormElement>("form");
    expect(new FormData(form).getAll("tag")).toEqual(["pond"]);
  });

  it("keeps a repeated tag in the field and says why", async () => {
    render(<TagInput label="Tags" defaultValue={["one"]} hint="Any word" />);
    const field = screen.getByRole("textbox");

    await userEvent.type(field, "One{Enter}");
    expect(field).toHaveValue("One");
    expect(screen.getByRole("alert")).toHaveTextContent("One is already there");
    expect(field).toHaveAttribute("aria-invalid", "true");

    await userEvent.type(field, "s");
    expect(screen.queryByRole("alert")).toBeNull();
    expect(field).toHaveAccessibleDescription("Any word");
  });

  it("says when a tag is refused", async () => {
    render(<TagInput label="Tags" accept={(tag) => tag !== "bad"} />);

    await userEvent.type(screen.getByRole("textbox"), "bad{Enter}");

    expect(screen.getByRole("alert")).toHaveTextContent(
      "bad does not fit here",
    );
  });

  it("says aloud what went in and out", async () => {
    render(<TagInput label="Tags" max={2} defaultValue={["one"]} />);
    const field = screen.getByRole("textbox");

    await userEvent.type(field, "two{Enter}");
    expect(screen.getByRole("status")).toHaveTextContent(
      "two added. 2 at most. Remove one to add another.",
    );
    await userEvent.type(field, "{Backspace}");
    expect(screen.getByRole("status")).toHaveTextContent("two removed");
  });

  it("takes a long pasted list without freezing", () => {
    const onValueChange = vi.fn();
    render(<TagInput label="Tags" max={300} onValueChange={onValueChange} />);
    const list = Array.from({ length: 100_000 }, (_, index) => `tag ${index}`);

    const start = performance.now();
    fireEvent.paste(screen.getByRole("textbox"), {
      clipboardData: { getData: () => list.join("\n") },
    });

    expect(performance.now() - start).toBeLessThan(1500);
    expect(onValueChange.mock.lastCall![0]).toHaveLength(300);
  });

  it("adds a suggestion with one press, says it, and keeps what was typed", async () => {
    const onValueChange = vi.fn();
    render(
      <TagInput
        label="Genres"
        defaultValue={["Horror"]}
        suggestions={["horror", "Action", "Puzzle"]}
        onValueChange={onValueChange}
      />,
    );
    const field = screen.getByRole("textbox", { name: "Genres" });
    const offered = screen.getByRole("group", { name: "Suggestions" });
    expect(
      screen.getByText("Suggestions").compareDocumentPosition(field) &
        Node.DOCUMENT_POSITION_PRECEDING,
    ).toBeTruthy();

    expect(
      within(offered).queryByRole("button", { name: "Add horror" }),
    ).toBeNull();
    await userEvent.type(field, "Rog");
    await userEvent.click(
      within(offered).getByRole("button", { name: "Add Action" }),
    );

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith(["Horror", "Action"]);
    expect(screen.getByRole("status")).toHaveTextContent("Action added");
    expect(field).toHaveValue("Rog");
    expect(field).toHaveFocus();
    expect(
      within(offered).queryByRole("button", { name: "Add Action" }),
    ).toBeNull();
  });

  it("offers each suggestion once, and none while it is full, read only or off", () => {
    const props = {
      label: "Genres",
      suggestions: ["Action", "action", "Puzzle"],
    };
    const { rerender } = render(<TagInput {...props} />);
    expect(screen.getAllByRole("button", { name: /^Add / })).toHaveLength(2);

    for (const extra of [
      { max: 1, defaultValue: ["x"] },
      { readOnly: true },
      { disabled: true },
    ]) {
      rerender(<TagInput key={JSON.stringify(extra)} {...props} {...extra} />);
      expect(screen.queryByRole("group", { name: "Suggestions" })).toBeNull();
    }
  });
});
