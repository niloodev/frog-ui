import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";

import { FeaturedCard } from "./FeaturedCard";

it("draws the initials of the title", () => {
  render(<FeaturedCard title="Low Tide Radio" />);

  expect(screen.getByText("LR")).toBeInTheDocument();
});

it("takes a drawing in place of the initials", () => {
  render(
    <FeaturedCard title="Low Tide Radio" art={<svg data-testid="art" />} />,
  );

  expect(screen.getByTestId("art")).toBeInTheDocument();
  expect(screen.queryByText("LR")).toBeNull();
});
