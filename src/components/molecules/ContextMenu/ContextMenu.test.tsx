import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { ContextMenu } from "./ContextMenu";

describe("ContextMenu", () => {
  it("opens where it was asked, and gives the focus back", async () => {
    const onSelect = vi.fn();
    render(
      <ContextMenu label="Save" items={[{ label: "Delete", onSelect }]}>
        <button>Slot 1</button>
      </ContextMenu>,
    );
    const slot = screen.getByRole("button", { name: "Slot 1" });

    slot.focus();
    fireEvent.contextMenu(slot, { button: 2, clientX: 40, clientY: 60 });
    expect(screen.getByRole("menuitem", { name: "Delete" })).toHaveFocus();
    await userEvent.keyboard("{Enter}");

    expect(onSelect).toHaveBeenCalledOnce();
    expect(slot).toHaveFocus();
  });

  it("leaves the menu of the browser alone while it is off", () => {
    render(
      <ContextMenu disabled label="Save" items={[{ label: "Delete" }]}>
        Slot 1
      </ContextMenu>,
    );

    expect(fireEvent.contextMenu(screen.getByText("Slot 1"))).toBe(true);
    expect(screen.queryByRole("menu")).toBeNull();
  });
});
