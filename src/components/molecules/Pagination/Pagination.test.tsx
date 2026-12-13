import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Pagination } from "./Pagination";
import { pagesAround } from "./Pagination.utils";

describe("Pagination", () => {
  it("walks, and stops at the ends", async () => {
    const onPageChange = vi.fn();
    render(
      <Pagination count={3} defaultPage={2} onPageChange={onPageChange} />,
    );
    const next = screen.getByRole("button", { name: "Next page" });

    await userEvent.click(next);
    expect(screen.getByRole("button", { name: "Page 3" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(next).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(next);

    expect(onPageChange).toHaveBeenCalledExactlyOnceWith(3);
  });

  it("holds a page that does not exist to the ones that do", () => {
    render(<Pagination count={4} page={99} />);

    expect(screen.getByRole("button", { name: "Page 4" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("makes links when it knows the addresses", () => {
    render(<Pagination count={3} hrefOf={(page) => `/saves?page=${page}`} />);

    expect(screen.getByRole("link", { name: "Page 2" })).toHaveAttribute(
      "href",
      "/saves?page=2",
    );
    expect(
      screen.getByRole("link", { name: "Previous page" }),
    ).not.toHaveAttribute("href");
  });

  it.each([
    [1, 5, [1, 2, 3, 4, 5]],
    [1, 20, [1, 2, 3, 4, 5, 0, 20]],
    [10, 20, [1, 0, 9, 10, 11, 0, 20]],
    [19, 20, [1, 0, 16, 17, 18, 19, 20]],
  ])("shows around page %i of %i", (page, count, expected) => {
    expect(pagesAround(page, count, 1)).toEqual(expected);
  });

  it("keeps the focus on the arrow when there are no more links", async () => {
    render(
      <Pagination count={3} defaultPage={2} hrefOf={(page) => `#${page}`} />,
    );
    const next = screen.getByRole("link", { name: "Next page" });

    next.focus();
    await userEvent.keyboard("{Enter}");

    expect(screen.getByRole("status")).toHaveTextContent("Page 3 of 3");
    expect(next).toHaveFocus();
    expect(next).toHaveAttribute("aria-disabled", "true");
  });

  it("stays on this page when a link opens in another tab", () => {
    const onPageChange = vi.fn();
    render(
      <Pagination
        count={3}
        hrefOf={(page) => `#${page}`}
        onPageChange={onPageChange}
      />,
    );

    fireEvent.click(screen.getByRole("link", { name: "Page 2" }), {
      ctrlKey: true,
    });

    expect(onPageChange).not.toHaveBeenCalled();
  });

  it.each([
    [Number.NaN, 4, "Page 1 of 4"],
    [2.5, 4, "Page 2 of 4"],
    [-3, 4, "Page 1 of 4"],
    [1, 0, "Page 0 of 0"],
  ])("makes sense of page %d of %d", (page, count, expected) => {
    render(<Pagination count={count} page={page} />);

    expect(screen.getByRole("status")).toHaveTextContent(expected);
  });
});
