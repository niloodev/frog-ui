import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { Button, IconButton } from "@/components/atoms";

import { Tooltip } from "./Tooltip";

beforeEach(() => void vi.useFakeTimers());
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

const after = (time: number) => act(() => vi.advanceTimersByTime(time));

describe("Tooltip", () => {
  it("describes its control and waits for the pointer to rest", () => {
    render(
      <Tooltip content="Cannot be undone">
        <Button>Delete</Button>
      </Tooltip>,
    );
    const button = screen.getByRole("button", { name: "Delete" });
    const tip = screen.getByText("Cannot be undone");
    expect(button).toHaveAccessibleDescription("Cannot be undone");

    fireEvent.pointerEnter(button, { pointerType: "mouse" });
    after(300);
    expect(tip.style.display).toBe("");
    after(200);
    expect(tip.style.display).toBe("block");
  });

  it("stays while the pointer is on it, and leaves with Escape", () => {
    render(
      <Tooltip content="Cannot be undone" delay={0}>
        <Button>Delete</Button>
      </Tooltip>,
    );
    const button = screen.getByRole("button", { name: "Delete" });
    const tip = screen.getByText("Cannot be undone");

    fireEvent.pointerEnter(button, { pointerType: "mouse" });
    after(0);
    fireEvent.pointerLeave(button);
    fireEvent.pointerEnter(tip);
    after(500);
    expect(tip.style.display).toBe("block");

    fireEvent.keyDown(document.body, { key: "Escape" });
    expect(tip.style.display).toBe("");
  });

  it("ignores a finger, which has no way to rest", () => {
    render(
      <Tooltip content="Cannot be undone" delay={0}>
        <Button>Delete</Button>
      </Tooltip>,
    );

    fireEvent.pointerEnter(screen.getByRole("button"), {
      pointerType: "touch",
    });
    after(500);

    expect(screen.getByText("Cannot be undone").style.display).toBe("");
  });

  it.each([undefined, null, false, ""])(
    "with %j to say, leaves the control and the Escape key alone",
    (content) => {
      render(
        <Tooltip content={content} delay={0}>
          <Button>Delete</Button>
        </Tooltip>,
      );
      const button = screen.getByRole("button", { name: "Delete" });
      fireEvent.pointerEnter(button, { pointerType: "mouse" });
      after(10);

      expect(fireEvent.keyDown(button, { key: "Escape" })).toBe(true);
      expect(button).not.toHaveAttribute("aria-describedby");
      expect(screen.queryByRole("tooltip", { hidden: true })).toBeNull();
    },
  );

  it.each([
    [1024, "right"],
    [60, "bottom"],
  ])(
    "in a window %i wide, asked for the right, goes to the %s",
    (width, side) => {
      const root = document.documentElement;
      vi.spyOn(root, "clientWidth", "get").mockReturnValue(width);
      vi.spyOn(root, "clientHeight", "get").mockReturnValue(800);
      vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue(
        new DOMRect(0, 0, 60, 20),
      );
      render(
        <Tooltip content="Saves" side="right" delay={0}>
          <Button>Open</Button>
        </Tooltip>,
      );

      fireEvent.pointerEnter(screen.getByRole("button"), {
        pointerType: "mouse",
      });
      after(0);

      expect(screen.getByText("Saves")).toHaveAttribute("data-side", side);
    },
  );

  it("does not describe a control with its own name again", () => {
    render(
      <>
        <Tooltip content="Delete">
          <button aria-label="delete">x</button>
        </Tooltip>
        <Tooltip content="Settings">
          <IconButton label="Settings" icon={<span />} />
        </Tooltip>
        <Tooltip content="Saved two minutes ago">
          <button>Save</button>
        </Tooltip>
        <Tooltip content="Export">
          <button>
            <svg />
            Export
          </button>
        </Tooltip>
        <Tooltip content="Delete">
          <button aria-label="Delete" aria-labelledby="named">
            x
          </button>
        </Tooltip>
        <span id="named">Delete the tape</span>
      </>,
    );

    expect(screen.getByRole("button", { name: "delete" })).not.toHaveAttribute(
      "aria-describedby",
    );
    expect(
      screen.getByRole("button", { name: "Settings" }),
    ).not.toHaveAttribute("aria-describedby");
    expect(
      screen.getByRole("button", { name: "Save" }),
    ).toHaveAccessibleDescription("Saved two minutes ago");
    expect(screen.getByRole("button", { name: "Export" })).not.toHaveAttribute(
      "aria-describedby",
    );
    expect(
      screen.getByRole("button", { name: "Delete the tape" }),
    ).toHaveAccessibleDescription("Delete");
  });
});
