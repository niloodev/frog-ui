import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { BootLog } from "./BootLog";

describe("BootLog", () => {
  beforeEach(() => void vi.useFakeTimers());
  afterEach(() => void vi.useRealTimers());

  it("shows one line at a time and tells when it is ready", () => {
    const onDone = vi.fn();
    render(
      <BootLog
        lines={["mounting", "ready"]}
        delay={100}
        interval={50}
        reserve={false}
        onDone={onDone}
      />,
    );
    expect(screen.queryByText("mounting")).not.toBeInTheDocument();

    act(() => void vi.advanceTimersByTime(100));
    expect(screen.getByText("mounting")).toBeInTheDocument();
    expect(screen.queryByText("ready")).not.toBeInTheDocument();

    act(() => void vi.advanceTimersByTime(50));
    expect(screen.getByText("ready")).toHaveAttribute("data-last", "true");
    expect(onDone).toHaveBeenCalledOnce();
  });

  it("goes on from where it was when a line arrives", () => {
    const log = (lines: string[]) => (
      <BootLog lines={lines} delay={100} interval={50} reserve={false} />
    );
    const { rerender } = render(log(["mounting", "ready"]));
    act(() => vi.advanceTimersByTime(200));
    expect(screen.getByText("ready")).toBeInTheDocument();

    rerender(log(["mounting", "ready", "one more"]));
    expect(screen.getByText("ready")).toBeInTheDocument();

    act(() => vi.advanceTimersByTime(50));
    expect(screen.getByText("one more")).toBeInTheDocument();
  });

  it("lights the ok at the end of a line", () => {
    render(<BootLog lines={["checking memory... ok"]} delay={0} />);
    act(() => void vi.advanceTimersByTime(0));

    expect(screen.getByText("ok")).toHaveClass("frog-boot-log__ok");
  });

  it("leaves a failed check unlit", () => {
    render(<BootLog lines={["database... not ok"]} delay={0} />);
    act(() => void vi.advanceTimersByTime(0));

    expect(screen.getByText("database... not ok")).toBeInTheDocument();
    expect(document.querySelector(".frog-boot-log__ok")).toBeNull();
  });

  it("shows every line at once with no interval", () => {
    const onDone = vi.fn();
    render(
      <BootLog
        lines={["one", "two", "three"]}
        interval={0}
        delay={500}
        reserve={false}
        onDone={onDone}
      />,
    );
    act(() => void vi.advanceTimersByTime(0));

    expect(screen.getByText("three")).toBeInTheDocument();
    expect(onDone).toHaveBeenCalledOnce();
  });

  it("tells how many lines are shown, for progress kept outside", () => {
    const onLine = vi.fn();
    render(
      <BootLog
        lines={["mounting", "linking", "ready"]}
        delay={100}
        interval={50}
        onLine={onLine}
      />,
    );

    act(() => void vi.advanceTimersByTime(200));

    expect(onLine.mock.calls).toEqual([[1], [2], [3]]);
  });

  it("tells once, with every line, when there is no interval", () => {
    const onLine = vi.fn();
    render(
      <BootLog lines={["one", "two", "three"]} interval={0} onLine={onLine} />,
    );

    act(() => void vi.advanceTimersByTime(0));

    expect(onLine.mock.calls).toEqual([[3]]);
  });

  it("tells once, with every line, when motion is reduced", () => {
    const media = vi.spyOn(window, "matchMedia").mockImplementation(
      (query: string) =>
        ({
          matches: query.includes("reduce"),
          media: query,
        }) as MediaQueryList,
    );
    const onLine = vi.fn();
    render(<BootLog lines={["one", "two"]} onLine={onLine} />);

    act(() => void vi.advanceTimersByTime(0));

    expect(onLine.mock.calls).toEqual([[2]]);
    media.mockRestore();
  });

  it("tells no line when there is none, and is still done", () => {
    const onLine = vi.fn();
    const onDone = vi.fn();
    render(<BootLog lines={[]} delay={0} onLine={onLine} onDone={onDone} />);

    act(() => void vi.advanceTimersByTime(0));

    expect(onLine).not.toHaveBeenCalled();
    expect(onDone).toHaveBeenCalledOnce();
  });
});
