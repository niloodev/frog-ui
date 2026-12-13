import { act, fireEvent, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { BootScreen } from "./BootScreen";

const LINES = ["mounting /dev/frog", "loading the pond", "ready"];
const pending = () =>
  screen
    .getAllByText(/mounting|loading|ready/)
    .filter((line) => line.closest("[data-pending]")).length;

describe("BootScreen", () => {
  beforeEach(() => void vi.useFakeTimers());
  afterEach(() => void vi.useRealTimers());

  it("boots line by line, then hands the focus to the start button", () => {
    const onEnter = vi.fn();
    render(
      <BootScreen
        fullscreen
        title="frog-ui"
        lines={LINES}
        delay={100}
        interval={50}
        onEnter={onEnter}
      />,
    );
    const screenRegion = screen.getByRole("region", { name: "Starting up" });
    expect(screenRegion).toHaveAttribute("aria-busy", "true");
    expect(screen.getByRole("button", { name: "Skip" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Start" })).toBeNull();

    act(() => void vi.advanceTimersByTime(100));
    expect(pending()).toBe(2);

    act(() => void vi.advanceTimersByTime(100));
    expect(pending()).toBe(0);
    expect(screenRegion).not.toHaveAttribute("aria-busy");
    const start = screen.getByRole("button", { name: "Start" });
    expect(start).toHaveFocus();

    fireEvent.click(start);
    expect(screenRegion).not.toHaveAttribute("data-leaving");
    act(() => void vi.advanceTimersByTime(300));
    fireEvent.click(start);
    expect(onEnter).not.toHaveBeenCalled();
    expect(screenRegion).toHaveAttribute("data-leaving", "true");
    act(() => void vi.advanceTimersByTime(400));
    expect(onEnter).toHaveBeenCalledOnce();

    fireEvent.click(start);
    act(() => void vi.runAllTimers());
    expect(onEnter).toHaveBeenCalledOnce();
  });

  it("shows every line at once with Escape or the skip button", () => {
    const { unmount } = render(
      <BootScreen title="frog-ui" lines={LINES} onEnter={() => undefined} />,
    );
    fireEvent.keyDown(screen.getByRole("region"), { key: "Escape" });
    act(() => void vi.runAllTimers());
    expect(pending()).toBe(0);
    expect(screen.getByRole("button", { name: "Start" })).toBeInTheDocument();
    unmount();

    render(
      <BootScreen title="frog-ui" lines={LINES} onEnter={() => undefined} />,
    );
    const skip = screen.getByRole("button", { name: "Skip" });
    skip.focus();
    fireEvent.click(skip);
    act(() => void vi.advanceTimersByTime(10));
    expect(pending()).toBe(0);
    expect(screen.getByRole("button", { name: "Start" })).toHaveFocus();
  });

  it("does not let a double press on skip come in", () => {
    const onEnter = vi.fn();
    const focus = vi.spyOn(HTMLElement.prototype, "focus");
    render(<BootScreen title="frog-ui" lines={LINES} onEnter={onEnter} />);

    fireEvent.click(screen.getByRole("button", { name: "Skip" }), {
      detail: 1,
    });
    act(() => void vi.advanceTimersByTime(10));
    const start = screen.getByRole("button", { name: "Start" });
    fireEvent.click(start, { detail: 2 });
    act(() => void vi.advanceTimersByTime(1000));
    fireEvent.click(start, { detail: 2 });
    act(() => void vi.runAllTimers());

    expect(onEnter).not.toHaveBeenCalled();
    expect(focus).toHaveBeenCalledWith(
      expect.objectContaining({ preventScroll: true, focusVisible: false }),
    );
  });

  it("skips with Escape from anywhere when it fills the window", () => {
    render(
      <BootScreen
        fullscreen
        title="frog-ui"
        lines={LINES}
        onEnter={() => undefined}
      />,
    );
    fireEvent.keyDown(document.body, { key: "Escape" });
    act(() => void vi.advanceTimersByTime(10));

    expect(pending()).toBe(0);
    expect(screen.getByRole("button", { name: "Start" })).toHaveFocus();
  });

  it("is ready at once with nothing to boot, and stays out of the way inline", () => {
    render(<BootScreen title="frog-ui" lines={[]} onEnter={() => undefined} />);

    expect(screen.getByRole("region")).not.toHaveAttribute("aria-busy");
    expect(screen.queryByRole("button", { name: "Skip" })).toBeNull();
    expect(screen.getByRole("button", { name: "Start" })).not.toHaveFocus();
  });

  it("lets go at once when motion is reduced", () => {
    vi.spyOn(window, "matchMedia").mockImplementation(
      (query: string) =>
        ({ matches: query.includes("reduce"), media: query }) as MediaQueryList,
    );
    const onEnter = vi.fn();
    render(<BootScreen title="frog-ui" lines={[]} onEnter={onEnter} />);

    act(() => void vi.advanceTimersByTime(300));
    fireEvent.click(screen.getByRole("button", { name: "Start" }));
    act(() => void vi.advanceTimersByTime(0));
    expect(onEnter).toHaveBeenCalledOnce();
    expect(screen.getByRole("region")).not.toHaveAttribute("data-leaving");
  });

  it("does not take the focus from the rest of the page", () => {
    const ref = createRef<HTMLElement>();
    render(
      <>
        <input aria-label="Elsewhere" />
        <BootScreen
          ref={ref}
          fullscreen
          title="frog-ui"
          lines={LINES}
          label="Booting"
          enterLabel="Come in"
          onEnter={() => undefined}
        />
      </>,
    );
    screen.getByRole("textbox", { name: "Elsewhere" }).focus();

    act(() => void vi.runAllTimers());
    expect(screen.getByRole("textbox", { name: "Elsewhere" })).toHaveFocus();
    expect(screen.getByRole("button", { name: "Come in" })).not.toHaveFocus();
    expect(ref.current).toBe(screen.getByRole("region", { name: "Booting" }));
  });
});
