import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { Slot } from "./Slot";

describe("Slot", () => {
  it("runs the cleaning of a ref, and never hands it null", () => {
    const clean = vi.fn();
    const own = vi.fn((node: HTMLElement | null) => {
      node!.dataset.seen = "yes";
      return clean;
    });
    const ours = { current: null as HTMLElement | null };
    const { unmount } = render(
      <Slot element={(<button ref={own} />) as never} ref={ours} />,
    );

    expect(ours.current).toBe(screen.getByRole("button"));
    unmount();

    expect(own).toHaveBeenCalledOnce();
    expect(clean).toHaveBeenCalledOnce();
    expect(ours.current).toBeNull();
  });
});
