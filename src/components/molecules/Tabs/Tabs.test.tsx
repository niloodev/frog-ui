import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Tabs } from "./Tabs";

const items = [
  { value: "one", label: "One", content: "First panel" },
  { value: "two", label: "Two", content: "Second panel", disabled: true },
  { value: "three", label: "Three", content: "Third panel" },
];

describe("Tabs", () => {
  it("shows the panel of the active tab, named after it", () => {
    render(<Tabs label="Sections" items={items} />);

    expect(screen.getByRole("tab", { name: "One" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByRole("tabpanel", { name: "One" })).toHaveTextContent(
      "First panel",
    );
  });

  it("skips disabled tabs and wraps around with the keyboard", async () => {
    const onValueChange = vi.fn();
    render(
      <Tabs label="Sections" items={items} onValueChange={onValueChange} />,
    );
    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Three" })).toHaveFocus();
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Third panel");

    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "One" })).toHaveFocus();

    await userEvent.keyboard("{End}");
    expect(onValueChange).toHaveBeenLastCalledWith("three");
  });

  it("starts on the first tab that opens", async () => {
    render(
      <Tabs
        label="Sections"
        items={[
          { value: "off", label: "Off", content: "Closed", disabled: true },
          { value: "my list", label: "My list", content: "Open panel" },
        ]}
      />,
    );

    expect(screen.getByRole("tabpanel", { name: "My list" })).toHaveTextContent(
      "Open panel",
    );
    await userEvent.tab();
    expect(screen.getByRole("tab", { name: "My list" })).toHaveFocus();
  });

  it("stays reachable when the value matches no tab", async () => {
    render(<Tabs label="Sections" items={items} value="gone" />);

    await userEvent.tab();

    expect(screen.getByRole("tab", { name: "One" })).toHaveFocus();
  });
});
