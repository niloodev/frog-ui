import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { FeaturedCard } from "./FeaturedCard";

it("draws the initials of the title", () => {
  render(<FeaturedCard title="Low Tide Radio" />);

  expect(screen.getByText("LR")).toBeInTheDocument();
});

it("takes a drawing in place of the initials", () => {
  render(
    <FeaturedCard title="Low Tide Radio" art={<svg data-testid="art" />} />,
  );

  expect(screen.getByTestId("art")).toBeInTheDocument();
  expect(screen.queryByText("LR")).toBeNull();
});

describe("FeaturedCard, opened and colored", () => {
  it("opens from the whole card, as a link or a button, and keeps its action", async () => {
    const onSelect = vi.fn();
    const onAction = vi.fn();
    render(
      <>
        <FeaturedCard title="Signal Lost" href="/tapes/signal" />
        <FeaturedCard
          title="Night Shift Diner"
          onSelect={onSelect}
          action={<button onClick={onAction}>Seen</button>}
        />
      </>,
    );

    expect(screen.getByRole("link", { name: "Signal Lost" })).toHaveAttribute(
      "href",
      "/tapes/signal",
    );
    await userEvent.click(
      screen.getByRole("button", { name: "Night Shift Diner" }),
    );
    await userEvent.click(screen.getByRole("button", { name: "Seen" }));
    expect(onSelect).toHaveBeenCalledOnce();
    expect(onAction).toHaveBeenCalledOnce();
  });

  it("takes any color for its border, and veils a picture under the text", () => {
    const { container } = render(
      <FeaturedCard title="Kelp" color="#a06bff" src="/kelp.png" />,
    );
    const card = container.querySelector<HTMLElement>(".frog-featured")!;

    expect(card).toHaveAttribute("data-colored");
    expect(card.style.getPropertyValue("--frog-tone")).toBe("#a06bff");
    expect(container.querySelector(".frog-featured__veil")).toBeInTheDocument();
  });

  it("keeps the kind in its tone, or neutral, never in the color", () => {
    const { rerender } = render(
      <FeaturedCard title="Kelp" color="#2a0a4a" kind="Native" />,
    );
    const head = () =>
      screen.getByText("Native").closest(".frog-featured__head");
    expect(head()).toHaveClass("frog-featured__head--plain");

    rerender(
      <FeaturedCard title="Kelp" color="#2a0a4a" kind="Native" tone="info" />,
    );
    expect(head()).toHaveClass("frog-tone-info");
    expect(head()).not.toHaveClass("frog-featured__head--plain");
  });
});

it("keeps the whole words of a cut line on hover, when they are text", () => {
  render(
    <FeaturedCard title="Kelp" kind="Film" caption={<b>PlayStation 2</b>} />,
  );

  expect(screen.getByText("Film")).toHaveAttribute("title", "Film");
  expect(screen.getByText("PlayStation 2").parentElement).not.toHaveAttribute(
    "title",
  );
});
