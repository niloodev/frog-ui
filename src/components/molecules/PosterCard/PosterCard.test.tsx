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
