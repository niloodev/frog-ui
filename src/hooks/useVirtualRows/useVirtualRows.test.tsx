import { act, fireEvent, render, screen } from "@testing-library/react";
import { useRef } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useVirtualRows } from "./useVirtualRows";

const ROW = 20;

function List({ count, enabled = true }: { count: number; enabled?: boolean }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { lines, gapAfter, focusProps } = useVirtualRows({
    count,
    scrollRef,
    enabled,
  });
  return (
    <div ref={scrollRef} data-testid="box" {...focusProps}>
      {lines.map(({ index, gapBefore }) => (
        <div key={index}>
          {gapBefore > 0 && <span data-gap={gapBefore} />}
          <button data-row-index={index}>row {index}</button>
        </div>
      ))}
      <span data-testid="after" data-gap={gapAfter} />
    </div>
  );
}

function Table({ count, measureKey }: { count: number; measureKey?: string }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { sight, gapAfter } = useVirtualRows({
    count,
    scrollRef,
    enabled: true,
    measureKey,
  });
  return (
    <div ref={scrollRef} data-testid="box">
      <table>
        <thead>
          <tr>
            <th>Name</th>
          </tr>
        </thead>
        <tbody>
          <tr data-row-index={0}>
            <td>row 0</td>
          </tr>
        </tbody>
      </table>
      <output data-testid="sight" data-gap={gapAfter}>
        {sight.join(" to ")}
      </output>
    </div>
  );
}

const drawn = () =>
  screen.queryAllByRole("button").map((button) => button.textContent);

beforeEach(() => {
  vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(ROW);
  vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockReturnValue(100);
  vi.spyOn(window, "requestAnimationFrame").mockImplementation((done) => {
    done(0);
    return 0;
  });
});
afterEach(() => void vi.restoreAllMocks());

describe("useVirtualRows", () => {
  it("draws only what is in sight, and keeps the room of the rest", () => {
    render(<List count={10_000} />);

    expect(drawn()).toHaveLength(21);
    expect(Number(screen.getByTestId("after").dataset.gap)).toBe(
      (10_000 - 21) * ROW,
    );
  });

  it("follows the scroll", () => {
    render(<List count={10_000} />);
    const box = screen.getByTestId("box");

    act(() => {
      box.scrollTop = 5_000 * ROW;
      fireEvent.scroll(box);
    });

    expect(drawn()[0]).toBe("row 4992");
    expect(drawn()).toContain("row 5004");
  });

  it("keeps the row with the focus drawn, far from the rest", () => {
    render(<List count={10_000} />);
    const box = screen.getByTestId("box");
    screen.getByRole("button", { name: "row 3" }).focus();

    act(() => {
      box.scrollTop = 9_000 * ROW;
      fireEvent.scroll(box);
    });

    expect(drawn()[0]).toBe("row 3");
    expect(screen.getByRole("button", { name: "row 3" })).toHaveFocus();
  });

  it("does not count the row under the header that stays on top", () => {
    render(<Table count={10_000} />);
    const box = screen.getByTestId("box");

    act(() => {
      box.scrollTop = 100 * ROW + ROW / 2;
      fireEvent.scroll(box);
    });

    expect(screen.getByTestId("sight")).toHaveTextContent("101 to 103");
  });

  it("counts the last row at the end, even when it is a little short", () => {
    vi.spyOn(HTMLElement.prototype, "scrollHeight", "get").mockReturnValue(
      100 * ROW + ROW - 1,
    );
    const { rerender } = render(<Table count={100} />);
    const box = screen.getByTestId("box");

    act(() => {
      box.scrollTop = 100 * ROW + ROW - 1 - 100;
      fireEvent.scroll(box);
    });

    expect(screen.getByTestId("sight")).toHaveTextContent("96 to 99");

    vi.spyOn(HTMLElement.prototype, "scrollHeight", "get").mockReturnValue(
      1000 * ROW,
    );
    rerender(<Table count={1000} />);
    expect(screen.getByTestId("sight")).toHaveTextContent(/^96 to 9\d$/);
  });

  it("measures the rows again when the key changes", () => {
    const { rerender } = render(<Table count={1_000} measureKey="md" />);
    const gap = () => Number(screen.getByTestId("sight").dataset.gap);
    expect(gap()).toBe((999 - 19) * ROW);

    vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(
      ROW * 2,
    );
    rerender(<Table count={1_000} measureKey="md" />);
    expect(gap()).toBe((999 - 19) * ROW);

    rerender(<Table count={1_000} measureKey="sm" />);
    expect(gap()).toBe((999 - 19) * ROW * 2);
  });

  it("draws everything when it is off", () => {
    render(<List count={50} enabled={false} />);

    expect(drawn()).toHaveLength(50);
  });
});

describe("Tab from a row out of sight", () => {
  it("lands on the rows in sight", () => {
    render(<List count={10_000} />);
    const box = screen.getByTestId("box");
    screen.getByRole("button", { name: "row 3" }).focus();
    act(() => {
      box.scrollTop = 9_000 * ROW;
      fireEvent.scroll(box);
    });

    fireEvent.keyDown(screen.getByRole("button", { name: "row 3" }), {
      key: "Tab",
    });

    expect(screen.getByRole("button", { name: "row 9000" })).toHaveFocus();
  });

  it("lands on the last row in sight going back, and lets go on leaving", () => {
    render(
      <>
        <List count={10_000} />
        <button>outside</button>
      </>,
    );
    const box = screen.getByTestId("box");
    screen.getByRole("button", { name: "row 3" }).focus();
    act(() => {
      box.scrollTop = 9_000 * ROW;
      fireEvent.scroll(box);
    });

    fireEvent.keyDown(screen.getByRole("button", { name: "row 3" }), {
      key: "Tab",
      shiftKey: true,
    });
    expect(screen.getByRole("button", { name: "row 9004" })).toHaveFocus();

    act(() => screen.getByRole("button", { name: "outside" }).focus());
    expect(screen.queryByRole("button", { name: "row 3" })).toBeNull();
  });
});
