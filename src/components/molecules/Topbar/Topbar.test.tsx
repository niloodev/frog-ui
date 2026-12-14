import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Topbar } from "./Topbar";

describe("Topbar", () => {
  it("is the banner, with the dots of a window when it has no brand", () => {
    const { container } = render(<Topbar title="~/pond">Links</Topbar>);

    expect(screen.getByRole("banner")).toHaveTextContent("~/pond");
    expect(container.querySelector(".frog-window-dots")).toBeInTheDocument();
  });

  it("can reach the right edge, for the buttons of a window", () => {
    const { rerender } = render(<Topbar brand="VEE" />);
    expect(screen.getByRole("banner")).not.toHaveAttribute("data-flush");

    rerender(<Topbar brand="VEE" flush data-tauri-drag-region />);

    expect(screen.getByRole("banner")).toHaveAttribute("data-flush");
    expect(screen.getByRole("banner")).toHaveAttribute(
      "data-tauri-drag-region",
    );
  });
});
