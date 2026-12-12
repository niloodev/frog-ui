import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Heading } from "./Heading";

describe("Heading", () => {
  it("separates the outline level from the visual size", () => {
    render(
      <Heading level={3} size="xl">
        Library
      </Heading>,
    );

    expect(screen.getByRole("heading", { level: 3 })).toHaveClass(
      "frog-heading--xl",
    );
  });

  it("keeps the prompt and the cursor out of the accessible name", () => {
    render(
      <Heading prompt="$" cursor>
        Library
      </Heading>,
    );

    expect(screen.getByRole("heading")).toHaveAccessibleName("Library");
  });
});
