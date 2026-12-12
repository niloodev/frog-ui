import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";

import { AvatarGroup } from "./AvatarGroup";

const people = ["Ana", "Bia", "Caio"].map((name) => ({ name }));

it("shows up to max and counts the rest", () => {
  const { rerender } = render(
    <AvatarGroup label="Players" people={people} max={2} />,
  );
  expect(screen.getAllByRole("img")).toHaveLength(2);
  expect(screen.getByText("and 1 more")).toBeInTheDocument();

  rerender(<AvatarGroup label="Players" people={people} max={3} />);
  expect(screen.queryByText(/more/)).not.toBeInTheDocument();
});
