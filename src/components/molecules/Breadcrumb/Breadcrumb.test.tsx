import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { Breadcrumb } from "./Breadcrumb";

const path = (...labels: string[]) =>
  labels.map((label) => ({ label, href: `#${label}` }));

describe("Breadcrumb", () => {
  it("links the way here, and marks this page", () => {
    render(<Breadcrumb items={path("Pond", "Saves", "Slot 1")} />);

    expect(screen.getAllByRole("link").map((link) => link.textContent)).toEqual(
      ["Pond", "Saves"],
    );
    expect(
      screen.getByRole("navigation").querySelector("[aria-current=page]"),
    ).toHaveTextContent("Slot 1");
  });

  it("puts the middle into a menu when it is long", async () => {
    render(<Breadcrumb max={3} items={path("a", "b", "c", "d", "e")} />);
    expect(screen.getAllByRole("link").map((link) => link.textContent)).toEqual(
      ["a", "d"],
    );

    await userEvent.click(screen.getByRole("button", { name: "More folders" }));

    expect(
      screen.getAllByRole("menuitem").map((item) => item.textContent),
    ).toEqual(["b", "c"]);
  });

  it("is only this page when there is no way", () => {
    render(<Breadcrumb items={path("Pond")} />);

    expect(screen.queryByRole("link")).toBeNull();
    expect(screen.getByText("Pond")).toBeInTheDocument();
  });

  it("does not offer a folder that has no address", async () => {
    const [first, ...others] = path("a", "b", "c", "d");
    render(<Breadcrumb max={3} items={[first!, { label: "x" }, ...others]} />);

    await userEvent.click(screen.getByRole("button", { name: "More folders" }));

    expect(screen.getByRole("menuitem", { name: "x" })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
  });
});
