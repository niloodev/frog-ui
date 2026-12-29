import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { PosterCard } from "./PosterCard";

describe("PosterCard", () => {
  it("is one button named after the title when selectable", async () => {
    const onSelect = vi.fn();
    render(<PosterCard title="Severance" onSelect={onSelect} />);

    await userEvent.click(screen.getByRole("button", { name: "Severance" }));

    expect(onSelect).toHaveBeenCalledOnce();
  });

  it("is a link when it has an address, and plain text otherwise", () => {
    const { rerender } = render(<PosterCard title="Severance" href="/s" />);
    expect(screen.getByRole("link", { name: "Severance" })).toHaveAttribute(
      "href",
      "/s",
    );

    rerender(<PosterCard title="Severance" />);
    expect(screen.getByRole("heading", { name: "Severance" })).toBeVisible();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});

it("takes a drawing in place of the initials", () => {
  render(<PosterCard title="Low Tide" art={<svg data-testid="art" />} />);

  expect(screen.getByTestId("art")).toBeInTheDocument();
  expect(screen.queryByText("LT")).toBeNull();
});

describe("PosterCard, opened and colored", () => {
  it("takes any color for its border, and keeps its own style", () => {
    const { container } = render(
      <PosterCard title="Kelp" color="#a06bff" style={{ width: 200 }} />,
    );
    const card = container.querySelector<HTMLElement>(".frog-poster")!;

    expect(card).toHaveAttribute("data-colored");
    expect(card.style.getPropertyValue("--frog-tone")).toBe("#a06bff");
    expect(card.style.width).toBe("200px");
  });

  it("keeps the corner words in its tone, not in the color", () => {
    render(
      <PosterCard
        title="Kelp"
        color="#2a0a4a"
        tone="info"
        corner={<span>Native</span>}
      />,
    );

    expect(screen.getByText("Native").parentElement).toHaveClass(
      "frog-poster__corner",
      "frog-tone-info",
    );
  });

  it("keeps the corner neutral when the color comes without a tone", () => {
    render(
      <PosterCard title="Kelp" color="#2a0a4a" corner={<span>Native</span>} />,
    );

    expect(screen.getByText("Native").parentElement).toHaveClass(
      "frog-poster__corner--plain",
    );
  });
});

it("keeps its action apart from the press that opens the card", async () => {
  const onSelect = vi.fn();
  const onAction = vi.fn();
  render(
    <PosterCard
      title="Kelp"
      onSelect={onSelect}
      action={<button onClick={onAction}>More</button>}
    />,
  );

  await userEvent.click(screen.getByRole("button", { name: "More" }));

  expect(onAction).toHaveBeenCalledOnce();
  expect(onSelect).not.toHaveBeenCalled();
});
