import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { CheckIcon } from "./Icon.glyphs";

describe("Icon", () => {
  it("is decorative by default", () => {
    const { container } = render(<CheckIcon />);

    expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
  });

  it("becomes an image when labeled", () => {
    render(<CheckIcon label="Completed" />);

    expect(screen.getByRole("img", { name: "Completed" })).toBeInTheDocument();
  });
});
