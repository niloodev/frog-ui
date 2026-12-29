import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";

import { Rating } from "./Rating";

describe("Rating", () => {
  it("is a group of radios that keeps its own value", async () => {
    const onValueChange = vi.fn();
    render(<Rating label="Your rating" onValueChange={onValueChange} />);

    await userEvent.click(screen.getByRole("radio", { name: "4 stars" }));

    expect(screen.getByRole("group", { name: "Your rating" })).toBeVisible();
    expect(screen.getByRole("radio", { name: "4 stars" })).toBeChecked();
    expect(onValueChange).toHaveBeenCalledWith(4);
  });

  it("moves with the arrow keys", async () => {
    render(<Rating label="Your rating" defaultValue={2} />);

    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}");

    expect(screen.getByRole("radio", { name: "3 stars" })).toBeChecked();
  });

  it("does not change on its own when controlled", async () => {
    render(<Rating label="Your rating" value={1} onValueChange={vi.fn()} />);

    await userEvent.click(screen.getByRole("radio", { name: "5 stars" }));

    expect(screen.getByRole("radio", { name: "1 star" })).toBeChecked();
  });

  it("reads as one image when it is read only", () => {
    render(<Rating label="Average" value={3.5} readOnly />);

    expect(
      screen.getByRole("img", { name: "Average: 3.5 out of 5" }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("radio")).not.toBeInTheDocument();
  });

  it("leaves every star free to pick when the score is between two", async () => {
    const onValueChange = vi.fn();
    render(
      <Rating label="Score" defaultValue={3.5} onValueChange={onValueChange} />,
    );

    await userEvent.click(screen.getByRole("radio", { name: "4 stars" }));

    expect(onValueChange).toHaveBeenCalledWith(4);
  });

  it("goes back to the start when the form is reset", async () => {
    render(
      <form aria-label="Review">
        <Rating label="Score" name="score" defaultValue={2} />
        <button type="reset">Reset</button>
      </form>,
    );
    const form = screen.getByRole<HTMLFormElement>("form");
    await userEvent.click(screen.getByRole("radio", { name: "5 stars" }));
    expect(new FormData(form).get("score")).toBe("5");

    await userEvent.click(screen.getByRole("button", { name: "Reset" }));

    expect(screen.getByRole("radio", { name: "2 stars" })).toBeChecked();
    expect(new FormData(form).get("score")).toBe("2");
  });

  it("speaks other languages, and gives its element when read only", () => {
    const ref = createRef<HTMLElement>();
    render(
      <Rating
        ref={ref}
        readOnly
        label="Nota"
        value={4}
        scoreLabel={(score, max) => `${score} de ${max}`}
      />,
    );

    expect(screen.getByRole("img", { name: "Nota: 4 de 5" })).toBeVisible();
    expect(ref.current).toHaveClass("frog-rating");
  });

  it("goes back to zero when the chosen score is picked again, if clearable", async () => {
    const onValueChange = vi.fn();
    render(
      <Rating
        label="Your rating"
        defaultValue={3}
        clearable
        onValueChange={onValueChange}
      />,
    );

    await userEvent.click(screen.getByRole("radio", { name: "3 stars" }));

    expect(onValueChange).toHaveBeenLastCalledWith(0);
    expect(screen.getByRole("radio", { name: "3 stars" })).not.toBeChecked();
  });

  it("clears with the space key on the chosen score", async () => {
    render(<Rating label="Your rating" defaultValue={2} clearable />);

    await userEvent.tab();
    await userEvent.keyboard(" ");

    expect(screen.getByRole("radio", { name: "2 stars" })).not.toBeChecked();
  });

  it("keeps the score when it is not clearable", async () => {
    render(<Rating label="Your rating" defaultValue={3} />);

    await userEvent.click(screen.getByRole("radio", { name: "3 stars" }));

    expect(screen.getByRole("radio", { name: "3 stars" })).toBeChecked();
  });

  it("can show its label like a field, without saying it twice", () => {
    render(
      <>
        <Rating label="Your rating" defaultValue={3} showLabel />
        <Rating label="Average" value={4} readOnly showLabel />
      </>,
    );

    expect(
      screen.getByRole("group", { name: "Your rating" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Your rating")).not.toHaveClass("frog-sr-only");
    expect(
      screen.getByRole("img", { name: "Average: 4 out of 5" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Average")).toHaveAttribute("aria-hidden", "true");
  });

  it("clears from the keyboard even when the engine sends no click", () => {
    const onValueChange = vi.fn();
    render(
      <Rating
        label="Your rating"
        defaultValue={3}
        clearable
        onValueChange={onValueChange}
      />,
    );
    const chosen = screen.getByRole("radio", { name: "3 stars" });

    expect(fireEvent.keyDown(chosen, { key: " " })).toBe(false);

    expect(onValueChange).toHaveBeenLastCalledWith(0);
    expect(chosen).not.toBeChecked();
  });

  it.each(["{Delete}", "{Backspace}"])("clears with %s", async (key) => {
    render(<Rating label="Your rating" defaultValue={4} clearable />);

    await userEvent.tab();
    await userEvent.keyboard(key);

    expect(screen.getByRole("radio", { name: "4 stars" })).not.toBeChecked();
  });

  it("still sends the form with Enter, and keeps the score", async () => {
    const onSubmit = vi.fn();
    render(
      <form
        aria-label="Review"
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
      >
        <Rating label="Your rating" defaultValue={2} clearable />
        <button type="submit">Send</button>
      </form>,
    );
    const chosen = screen.getByRole("radio", { name: "2 stars" });

    expect(fireEvent.keyDown(chosen, { key: "Enter" })).toBe(true);
    expect(chosen).toBeChecked();
  });

  it("does not clear with Space on a score not chosen", () => {
    render(<Rating label="Your rating" defaultValue={2} clearable />);

    fireEvent.keyDown(screen.getByRole("radio", { name: "4 stars" }), {
      key: " ",
    });

    expect(screen.getByRole("radio", { name: "2 stars" })).toBeChecked();
  });

  it("brings the focus to the first star when a press clears it", async () => {
    render(<Rating label="Your rating" defaultValue={3} clearable />);

    await userEvent.click(screen.getByRole("radio", { name: "3 stars" }));

    expect(screen.getByRole("radio", { name: "1 star" })).toHaveFocus();
  });

  it("leaves the focus where it was when the owner keeps the score", () => {
    render(
      <Rating
        label="Your rating"
        value={3}
        onValueChange={vi.fn()}
        clearable
      />,
    );
    const chosen = screen.getByRole("radio", { name: "3 stars" });
    chosen.focus();

    fireEvent.keyDown(chosen, { key: "Delete" });

    expect(chosen).toHaveFocus();
    expect(chosen).toBeChecked();
  });

  it("keeps a description of its own along with the empty words", () => {
    render(
      <>
        <p id="why">Rate after playing</p>
        <Rating label="Your rating" aria-describedby="why" />
      </>,
    );

    expect(
      screen.getByRole("group", { name: "Your rating" }),
    ).toHaveAccessibleDescription("Rate after playing No rating");
  });

  it("leaves the keys alone when it is not clearable", async () => {
    render(<Rating label="Your rating" defaultValue={4} />);

    await userEvent.tab();
    await userEvent.keyboard("{Delete}");

    expect(screen.getByRole("radio", { name: "4 stars" })).toBeChecked();
  });

  it("says when there is no score, and announces the clearing", async () => {
    render(<Rating label="Your rating" defaultValue={1} clearable />);
    const group = screen.getByRole("group", { name: "Your rating" });
    expect(group).toHaveAccessibleDescription(
      "Pick it again or press Delete to clear",
    );
    expect(screen.getByRole("status")).toHaveTextContent("");

    await userEvent.click(screen.getByRole("radio", { name: "1 star" }));

    expect(group).toHaveAccessibleDescription("No rating");
    expect(screen.getByRole("status")).toHaveTextContent("No rating");
  });

  it("shows the empty words beside the stars and in the read only name", () => {
    render(
      <>
        <Rating label="Score" showValue emptyLabel="Sem nota" />
        <Rating label="Average" value={0} readOnly />
      </>,
    );

    expect(
      screen.getByText("Sem nota", { selector: ".frog-rating__value" }),
    ).toBeVisible();
    expect(
      screen.getByRole("img", { name: "Average: No rating" }),
    ).toBeVisible();
  });

  it("gives half a star with the pointer and the arrows, when asked", async () => {
    const onValueChange = vi.fn();
    render(
      <Rating label="Your rating" step={0.5} onValueChange={onValueChange} />,
    );
    expect(screen.getAllByRole("radio")).toHaveLength(10);

    await userEvent.click(screen.getByRole("radio", { name: "3.5 stars" }));
    expect(onValueChange).toHaveBeenLastCalledWith(3.5);
    await userEvent.keyboard("{ArrowRight}");

    expect(onValueChange).toHaveBeenLastCalledWith(4);
    expect(screen.getByRole("radio", { name: "4 stars" })).toBeChecked();
  });

  it("clears, resets and sends a half like any other score", async () => {
    render(
      <form aria-label="Review">
        <Rating
          label="Score"
          name="score"
          step={0.5}
          defaultValue={2.5}
          clearable
        />
        <button type="reset">Reset</button>
      </form>,
    );
    const form = screen.getByRole<HTMLFormElement>("form");
    expect(new FormData(form).get("score")).toBe("2.5");

    await userEvent.click(screen.getByRole("radio", { name: "2.5 stars" }));
    expect(new FormData(form).get("score")).toBeNull();
    const first = screen.getByRole("radio", { name: "0.5 stars" });
    expect(first).toHaveFocus();
    expect(first).not.toHaveAttribute("tabindex");
    expect(screen.getByRole("radio", { name: "1 star" })).toHaveAttribute(
      "tabindex",
      "-1",
    );

    await userEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(screen.getByRole("radio", { name: "2.5 stars" })).toBeChecked();
  });

  it.each([
    { max: 10, step: 1, room: "5ch" },
    { max: 10, step: 0.5, room: "6ch" },
    { max: 5, step: 1, room: "3ch" },
  ] as const)(
    "keeps room for the widest score of $max in steps of $step",
    ({ max, step, room }) => {
      render(
        <Rating
          label="Score"
          defaultValue={3}
          max={max}
          step={step}
          showValue
        />,
      );

      expect(
        screen
          .getByText(`/${max}`)
          .style.getPropertyValue("--frog-rating-room"),
      ).toBe(room);
    },
  );

  it("says how to clear, on hover and to screen readers, in any language", () => {
    render(
      <Rating
        label="Sua nota"
        defaultValue={3}
        clearable
        showValue
        clearLabel="Zerar"
        clearHint="Delete zera a nota"
      />,
    );

    expect(
      screen.getByRole("group", { name: "Sua nota" }),
    ).toHaveAccessibleDescription("Delete zera a nota");
    fireEvent.pointerEnter(screen.getByRole("radio", { checked: true }), {
      pointerType: "mouse",
    });
    expect(screen.getByText("Zerar")).toBeVisible();
  });

  it("lets the empty rating be passed with one Tab, and comes back to the first star", async () => {
    render(
      <>
        <Rating label="Your rating" defaultValue={3} clearable />
        <button>After</button>
      </>,
    );

    await userEvent.tab();
    await userEvent.keyboard("{Delete}");

    expect(screen.getByRole("radio", { name: "1 star" })).toHaveFocus();
    expect(screen.getByRole("radio", { name: "2 stars" })).toHaveAttribute(
      "tabindex",
      "-1",
    );
    await userEvent.tab();
    expect(screen.getByRole("button", { name: "After" })).toHaveFocus();
  });
});

it("goes back to its own score when it locks under the pointer", () => {
  const { rerender } = render(<Rating label="Tape" value={3} showValue />);
  fireEvent.pointerEnter(screen.getByRole("radio", { name: "5 stars" }), {
    pointerType: "mouse",
  });
  expect(screen.getByText("5").parentElement).toHaveTextContent("5/5");

  rerender(<Rating label="Tape" value={3} showValue readOnly />);

  expect(screen.getByText("3").parentElement).toHaveTextContent("3/5");
});
