import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { TypingText } from "./TypingText";

const visible = (container: HTMLElement) =>
  container.querySelector("[aria-hidden]")!.firstChild!.textContent;

describe("TypingText", () => {
  beforeEach(() => void vi.useFakeTimers());
  afterEach(() => void vi.useRealTimers());

  it("types one character at a time and tells when it is done", () => {
    const onDone = vi.fn();
    const { container } = render(
      <TypingText text="ready" speed={10} cursor={false} onDone={onDone} />,
    );
    expect(screen.getAllByText("ready")[0]).toHaveClass("frog-sr-only");

    act(() => void vi.advanceTimersByTime(25));
    expect(visible(container)).toBe("re");

    act(() => void vi.advanceTimersByTime(100));
    expect(visible(container)).toBe("ready");
    expect(onDone).toHaveBeenCalledOnce();
  });
});
