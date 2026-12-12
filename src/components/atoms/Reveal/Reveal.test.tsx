import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Reveal } from "./Reveal";

describe("Reveal", () => {
  it("only plays the way out after it was shown", () => {
    const { rerender } = render(<Reveal shown={false}>Panel</Reveal>);
    expect(screen.getByText("Panel")).toHaveAttribute("data-state", "hidden");

    rerender(<Reveal shown>Panel</Reveal>);
    expect(screen.getByText("Panel")).toHaveAttribute("data-state", "shown");

    rerender(<Reveal shown={false}>Panel</Reveal>);
    expect(screen.getByText("Panel")).toHaveAttribute("data-state", "leaving");
  });

  it("takes the element and the delay", () => {
    render(
      <Reveal shown as="section" delay={120}>
        Panel
      </Reveal>,
    );
    const panel = screen.getByText("Panel");

    expect(panel.tagName).toBe("SECTION");
    expect(panel.style.getPropertyValue("--frog-reveal-delay")).toBe("120ms");
  });
});
