import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Avatar } from "./Avatar";
import { toneOf } from "./Avatar.utils";

describe("Avatar", () => {
  it("is an image named after the person", () => {
    render(<Avatar name="Ada Lovelace" />);

    expect(screen.getByRole("img", { name: "Ada Lovelace" })).toHaveTextContent(
      "AL",
    );
  });

  it("says the status along with the name", () => {
    render(<Avatar name="Ada Lovelace" status="away" />);

    expect(
      screen.getByRole("img", { name: "Ada Lovelace, away" }),
    ).toBeInTheDocument();
  });

  it("gives the same name the same color", () => {
    expect(toneOf("Ada Lovelace")).toBe(toneOf("Ada Lovelace"));
    expect(toneOf("")).toBeDefined();
  });
});
