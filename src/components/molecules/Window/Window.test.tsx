import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Window } from "./Window";

describe("Window", () => {
  it("is a region named by its title", () => {
    render(<Window title="bash: ~/library">9 titles mounted.</Window>);

    expect(
      screen.getByRole("region", { name: "bash: ~/library" }),
    ).toHaveTextContent("9 titles mounted.");
  });

  it("hands its title bar the shape of a window without a frame", () => {
    const { container } = render(
      <Window
        title="Vee"
        titlebarProps={{
          flush: true,
          dots: false,
          "data-tauri-drag-region": true,
        }}
      >
        Body
      </Window>,
    );
    const bar = container.querySelector(".frog-titlebar");

    expect(bar).toHaveAttribute("data-flush");
    expect(bar).toHaveAttribute("data-tauri-drag-region");
    expect(container.querySelector(".frog-window-dots")).toBeNull();
    expect(screen.getByRole("region", { name: "Vee" })).toBeVisible();
  });
});
