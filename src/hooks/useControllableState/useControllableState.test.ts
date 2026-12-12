import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { useControllableState } from "./useControllableState";

describe("useControllableState", () => {
  it("keeps its own value when the parent does not", () => {
    const onChange = vi.fn();
    const { result } = renderHook(() =>
      useControllableState({ defaultValue: 1, onChange }),
    );
    act(() => result.current[1](2));

    expect(result.current[0]).toBe(2);
    expect(onChange).toHaveBeenCalledWith(2);
  });

  it("only asks for a change when the parent owns the value", () => {
    const onChange = vi.fn();
    const { result } = renderHook(() =>
      useControllableState({ value: 1, defaultValue: 0, onChange }),
    );
    act(() => result.current[1](2));

    expect(result.current[0]).toBe(1);
    expect(onChange).toHaveBeenCalledWith(2);
  });

  it("stays quiet when the value is the same", () => {
    const onChange = vi.fn();
    const { result } = renderHook(() =>
      useControllableState({ defaultValue: 1, onChange }),
    );
    act(() => result.current[1](1));

    expect(onChange).not.toHaveBeenCalled();
  });
});
