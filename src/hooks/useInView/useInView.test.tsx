import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useInView } from "./useInView";
import type { InViewOptions } from "./useInView";

let show: (inView: boolean) => void;
const disconnect = vi.fn();

beforeEach(() => {
  disconnect.mockClear();
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(tell: (entries: { isIntersecting: boolean }[]) => void) {
        show = (isIntersecting) => act(() => tell([{ isIntersecting }]));
      }
      observe = vi.fn();
      disconnect = disconnect;
    },
  );
});
afterEach(() => vi.unstubAllGlobals());

function Probe(props: InViewOptions) {
  const [ref, inView] = useInView<HTMLParagraphElement>(props);
  return <p ref={ref}>{inView ? "in" : "out"}</p>;
}

describe("useInView", () => {
  it("stops watching after the first time", () => {
    render(<Probe />);
    expect(screen.getByText("out")).toBeInTheDocument();

    show(true);

    expect(screen.getByText("in")).toBeInTheDocument();
    expect(disconnect).toHaveBeenCalledOnce();
  });

  it("follows the element in and out when asked to", () => {
    render(<Probe once={false} />);

    show(true);
    show(false);

    expect(screen.getByText("out")).toBeInTheDocument();
    expect(disconnect).not.toHaveBeenCalled();
  });
});
