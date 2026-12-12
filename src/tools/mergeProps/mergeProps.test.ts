import { describe, expect, it, vi } from "vitest";

import { mergeProps } from "./mergeProps";

describe("mergeProps", () => {
  it("runs both handlers, theirs first", () => {
    const calls: string[] = [];
    const { onClick } = mergeProps(
      { onClick: () => calls.push("theirs") },
      { onClick: () => calls.push("ours") },
    );
    onClick();

    expect(calls).toEqual(["theirs", "ours"]);
  });

  it("lets theirs call off a click, but not a blur", () => {
    const ours = vi.fn();
    const theirs = { onClick: () => undefined, onBlur: () => undefined };
    const merged = mergeProps(theirs, { onClick: ours, onBlur: ours });
    const event = { defaultPrevented: true };

    (merged.onClick as (event: object) => void)(event);
    expect(ours).not.toHaveBeenCalled();
    (merged.onBlur as (event: object) => void)(event);
    expect(ours).toHaveBeenCalledOnce();
  });

  it("keeps both descriptions, and theirs where ours is empty", () => {
    expect(
      mergeProps(
        { "aria-describedby": "hint", id: "mine" },
        { "aria-describedby": "tip", id: undefined },
      ),
    ).toEqual({ "aria-describedby": "hint tip", id: "mine" });
  });
});
