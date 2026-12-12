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
});
