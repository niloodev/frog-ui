import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { Button } from "@/components/atoms";

import { Tooltip } from "./Tooltip";

beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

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
});
