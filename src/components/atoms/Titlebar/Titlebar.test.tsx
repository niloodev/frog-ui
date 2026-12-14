import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it } from "vitest";

import { Titlebar } from "./Titlebar";

describe("Titlebar", () => {
  it("names the region it heads, and keeps the dots out of the way", () => {
    const { container } = render(
      <section aria-labelledby="bar-title">
        <Titlebar title="bash: ~/library" titleId="bar-title" />
      </section>,
    );

    expect(
      screen.getByRole("region", { name: "bash: ~/library" }),
    ).toBeInTheDocument();
    expect(container.querySelector(".frog-window-dots")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  });

  it("puts the aside at the end, and can leave the dots out", () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = render(
      <Titlebar
        ref={ref}
        title="logs"
        dots={false}
        aside={<button>Close</button>}
      />,
    );

    expect(container.querySelector(".frog-window-dots")).toBeNull();
    expect(
      screen.getByRole("button", { name: "Close" }).parentElement,
    ).toHaveClass("frog-titlebar__aside");
    expect(ref.current).toHaveClass("frog-titlebar");
  });

  it("can reach the right edge, for the buttons of a window", () => {
    const { container, rerender } = render(<Titlebar title="Vee" />);
    expect(container.firstElementChild).not.toHaveAttribute("data-flush");

    rerender(<Titlebar title="Vee" flush />);

    expect(container.firstElementChild).toHaveAttribute("data-flush");
  });
});
