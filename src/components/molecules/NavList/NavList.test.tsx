import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { NavList } from "./NavList";

const sections = [
  { items: [{ id: "all", label: "All" }] },
  { label: "Types", items: [{ id: "film", label: "Film", href: "#film" }] },
];

describe("NavList", () => {
  it("marks the active item for screen readers", () => {
    render(<NavList label="Library" sections={sections} activeId="all" />);

    expect(screen.getByRole("button", { name: "All" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("link", { name: "Film" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("selects with the keyboard", async () => {
    const onSelect = vi.fn();
    render(<NavList label="Library" sections={sections} onSelect={onSelect} />);

    await userEvent.tab();
    await userEvent.keyboard("{Enter}");

    expect(onSelect).toHaveBeenCalledWith("all");
  });
});
