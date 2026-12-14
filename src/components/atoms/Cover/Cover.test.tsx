import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Cover } from "./Cover";

describe("Cover", () => {
  it("draws the initials, hidden from screen readers, until there is a picture", () => {
    const { container, rerender } = render(<Cover title="Low Tide" />);
    expect(screen.getByText("LT")).toHaveAttribute("aria-hidden", "true");
    expect(screen.queryByRole("img")).toBeNull();

    rerender(<Cover title="Low Tide" src="/tide.png" />);
    expect(container.querySelector("img")).toHaveAttribute("alt", "");
    expect(screen.getByText("LT")).toBeInTheDocument();
  });

  it("is one image named by alt, with what sits on top still read", () => {
    const { container } = render(
      <Cover title="Low Tide" alt="Cover of Low Tide" src="/tide.png">
        <span>Playing</span>
      </Cover>,
    );

    const image = screen.getByRole("img", { name: "Cover of Low Tide" });
    expect(image).not.toContainElement(screen.getByText("Playing"));
    expect(container.querySelector("img")).toHaveAttribute("loading", "lazy");
  });

  it("takes any color and shape, keeping its own style", () => {
    const { container } = render(
      <Cover
        title="Kelp"
        color="#a06bff"
        aspect={2 / 3}
        glow
        style={{ width: 240 }}
      />,
    );
    const cover = container.firstElementChild as HTMLElement;

    expect(cover.style.getPropertyValue("--frog-tone")).toBe("#a06bff");
    expect(Number(cover.style.getPropertyValue("--frog-cover-aspect"))).toBe(
      2 / 3,
    );
    expect(cover.style.width).toBe("240px");
    expect(cover).toHaveAttribute("data-glow");
  });

  it("takes a drawing in place of the initials, and things on top", () => {
    render(
      <Cover title="Low Tide" art={<svg data-testid="art" />}>
        <span>New</span>
      </Cover>,
    );

    expect(screen.getByTestId("art")).toBeInTheDocument();
    expect(screen.queryByText("LT")).toBeNull();
    expect(screen.getByText("New")).toBeVisible();
  });
});
