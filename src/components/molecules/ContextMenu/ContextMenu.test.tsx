import { act, fireEvent, render, screen } from "@testing-library/react";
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
    expect(screen.getByRole("menu")).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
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

it("starts at the first item when the menu key opens it", () => {
  render(
    <ContextMenu label="Save" items={[{ label: "Delete" }]}>
      <button>Slot 1</button>
    </ContextMenu>,
  );

  fireEvent.contextMenu(screen.getByRole("button", { name: "Slot 1" }));

  expect(screen.getByRole("menuitem", { name: "Delete" })).toHaveFocus();
});

describe("a menu that depends on what is pressed", () => {
  const byTarget = (
    <ContextMenu
      label={(target) => target.textContent ?? ""}
      items={(target) =>
        target.closest("[data-off]")
          ? null
          : [{ label: `Open ${target.textContent}` }]
      }
    >
      <button>Kelp</button>
      <button>Reed</button>
      <p data-off="">Notes</p>
    </ContextMenu>
  );

  it("shows the entries and the name of the element under the pointer", () => {
    render(byTarget);

    fireEvent.contextMenu(screen.getByRole("button", { name: "Reed" }), {
      button: 2,
    });

    expect(screen.getByRole("menu", { name: "Reed" })).toBeVisible();
    expect(
      screen.getByRole("menuitem", { name: "Open Reed" }),
    ).toBeInTheDocument();
  });

  it("leaves the menu of the browser alone where it gives none", () => {
    render(byTarget);

    expect(fireEvent.contextMenu(screen.getByText("Notes"))).toBe(true);
    expect(screen.queryByRole("menu")).toBeNull();
  });

  it("stays closed when its entries go away and come back", () => {
    const show = (items: { label: string }[]) => (
      <ContextMenu label="Save" items={items}>
        <button>Slot 1</button>
      </ContextMenu>
    );
    const { rerender } = render(show([{ label: "Delete" }]));
    const slot = screen.getByRole("button", { name: "Slot 1" });
    slot.focus();
    fireEvent.contextMenu(slot, { button: 2 });

    rerender(show([]));
    expect(screen.queryByRole("menu")).toBeNull();
    expect(slot).toHaveFocus();

    rerender(show([{ label: "Delete" }]));
    expect(screen.queryByRole("menu")).toBeNull();
  });

  it("does not scroll the page when it gives the focus back", async () => {
    render(byTarget);
    const kelp = screen.getByRole("button", { name: "Kelp" });
    kelp.focus();
    fireEvent.contextMenu(kelp, { button: 2 });
    const focus = vi.spyOn(kelp, "focus");

    await userEvent.keyboard("{Escape}");

    expect(focus).toHaveBeenCalledExactlyOnceWith({ preventScroll: true });
  });

  it("opens only the innermost area under a finger that holds", () => {
    vi.useFakeTimers();
    try {
      render(
        <ContextMenu label="Shelf" items={[{ label: "Sort" }]}>
          <ContextMenu
            label="Tape"
            items={(target) =>
              target.closest("[data-off]") ? null : [{ label: "Play" }]
            }
          >
            <span>Kelp</span>
            <span data-off="">Gap</span>
          </ContextMenu>
        </ContextMenu>,
      );
      const hold = (text: string) => {
        fireEvent.pointerDown(screen.getByText(text), { pointerType: "touch" });
        act(() => void vi.advanceTimersByTime(600));
        fireEvent.pointerUp(screen.getByText(text), { pointerType: "touch" });
      };

      hold("Kelp");
      hold("Play");
      fireEvent.contextMenu(screen.getByRole("menuitem", { name: "Play" }), {
        button: 2,
      });
      expect(screen.getAllByRole("menu")).toHaveLength(1);
      expect(screen.getByRole("menu", { name: "Tape" })).toBeVisible();

      fireEvent.keyDown(document, { key: "Escape" });
      hold("Gap");
      expect(screen.getAllByRole("menu")).toHaveLength(1);
      expect(screen.getByRole("menu", { name: "Shelf" })).toBeVisible();
    } finally {
      vi.useRealTimers();
    }
  });
});
