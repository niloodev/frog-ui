import { render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { CountUp } from "./CountUp";

beforeEach(() => {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(private readonly tell: IntersectionObserverCallback) {}
      observe() {
        this.tell(
          [{ isIntersecting: true } as IntersectionObserverEntry],
          this as unknown as IntersectionObserver,
        );
      }
      disconnect() {}
    },
  );
  vi.stubGlobal("matchMedia", () => ({ matches: false }));
});
afterEach(() => vi.unstubAllGlobals());

const shownIn = (container: HTMLElement) =>
  container.querySelector("[aria-hidden]")!.textContent;

it("gives the final number to screen readers from the start", () => {
  render(<CountUp to={1200} format={(value) => `${value} saves`} />);

  expect(screen.getByText("1200 saves")).toHaveClass("frog-sr-only");
  expect(screen.getByText("0 saves")).toHaveAttribute("aria-hidden", "true");
});

it("ends on the exact number, decimals included", async () => {
  const seen: number[] = [];
  const { container } = render(
    <CountUp
      to={4.8}
      duration={60}
      format={(value) => {
        seen.push(value);
        return String(value);
      }}
    />,
  );

  await waitFor(() => expect(shownIn(container)).toBe("4.8"));
  expect(Math.min(...seen)).toBeGreaterThanOrEqual(0);
});

it("goes on from the number on screen when the target changes", async () => {
  const { container, rerender } = render(<CountUp to={1000} duration={30} />);
  await waitFor(() => expect(shownIn(container)).toBe("1000"));

  rerender(<CountUp to={1001} duration={30} />);

  expect(shownIn(container)).toBe("1000");
  await waitFor(() => expect(shownIn(container)).toBe("1001"));
});
