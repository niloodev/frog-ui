import { render, screen } from "@testing-library/react";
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
});
