import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { CopyField } from "./CopyField";

describe("CopyField", () => {
  it("copies and says so", async () => {
    const user = userEvent.setup();
    render(<CopyField label="Link" value="https://example.com" />);

    await user.click(screen.getByRole("button", { name: "Copy" }));

    expect(await navigator.clipboard.readText()).toBe("https://example.com");
    expect(screen.getByRole("status")).toHaveTextContent("Copied");
  });

  it("selects the text when the browser refuses", async () => {
    const user = userEvent.setup();
    vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(new Error());
    render(<CopyField label="Link" value="https://example.com" />);
    const field = screen.getByRole<HTMLInputElement>("textbox");

    await user.click(screen.getByRole("button", { name: "Copy" }));

    expect(await screen.findAllByText(/copy it by hand/)).toHaveLength(2);
    expect(field).toHaveFocus();
    expect(field.selectionEnd).toBe(field.value.length);
  });

  it("forgets a copy after a while, but not a failure", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(<CopyField label="Link" value="https://example.com" />);
    const button = screen.getByRole("button", { name: "Copy" });
    const later = () => act(() => vi.advanceTimersByTimeAsync(5000));

    await user.click(button);
    await act(() => vi.advanceTimersByTimeAsync(1800));
    await user.click(button);
    await act(() => vi.advanceTimersByTimeAsync(1000));
    expect(screen.getByRole("status")).toHaveTextContent("Copied");
    await later();
    expect(screen.getByRole("status")).toBeEmptyDOMElement();

    vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(new Error());
    await user.click(button);
    await later();
    expect(screen.getByRole("status")).toHaveTextContent(/copy it by hand/);
    await user.tab();
    await user.tab();
    expect(screen.queryByText(/copy it by hand/)).toBeNull();
    vi.useRealTimers();
  });
});
