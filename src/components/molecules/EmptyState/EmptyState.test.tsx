import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { EmptyState } from "./EmptyState";

describe("EmptyState", () => {
  it("colors the art with a tone, and only the art", () => {
    const { container } = render(
      <EmptyState title="The library did not load" tone="danger" art="!" />,
    );

    expect(container.querySelector(".frog-empty__art")).toHaveClass(
      "frog-tone-danger",
    );
    expect(
      screen.getByRole("heading", { name: "The library did not load" }),
    ).not.toHaveClass("frog-tone-danger");
  });
});
