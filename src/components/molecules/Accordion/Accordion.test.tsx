import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Accordion } from "./Accordion";

const items = [
  { id: "a", title: "First", content: "One" },
  { id: "b", title: "Second", content: "Two" },
  { id: "c", title: "Third", content: "Three", disabled: true },
];
const isOpen = (title: string) =>
  screen.getByRole("heading", { name: title }).closest("details")!.open;

const openByBrowser = (title: string) => {
  const details = screen
    .getByRole("heading", { name: title })
    .closest("details")!;
  details.open = true;
  fireEvent(details, new Event("toggle"));
};

describe("Accordion", () => {
  it("opens many, and tells which", async () => {
    const onValueChange = vi.fn();
    render(<Accordion items={items} onValueChange={onValueChange} />);

    await userEvent.click(screen.getByText("First"));
    await userEvent.click(screen.getByText("Second"));
    expect([isOpen("First"), isOpen("Second")]).toEqual([true, true]);
    expect(onValueChange).toHaveBeenLastCalledWith(["a", "b"]);

    await userEvent.click(screen.getByText("First"));
    expect(isOpen("First")).toBe(false);
  });

  it("keeps one at a time when asked, and leaves what is off", async () => {
    render(<Accordion single items={items} defaultValue={["a"]} />);

    await userEvent.click(screen.getByText("Second"));
    expect([isOpen("First"), isOpen("Second")]).toEqual([false, true]);

    await userEvent.click(screen.getByText("Third"));
    expect(isOpen("Third")).toBe(false);
  });

  it("does not move on its own when the parent owns it", async () => {
    const onValueChange = vi.fn();
    render(
      <Accordion items={items} value={[]} onValueChange={onValueChange} />,
    );

    await userEvent.click(screen.getByText("First"));

    expect(onValueChange).toHaveBeenCalledWith(["a"]);
    expect(isOpen("First")).toBe(false);
  });

  it("follows what the browser opens when someone searches the page", () => {
    const onValueChange = vi.fn();
    render(<Accordion items={items} onValueChange={onValueChange} />);

    openByBrowser("Second");

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith(["b"]);
    expect(isOpen("Second")).toBe(true);
  });

  it("closes again what the browser opens against the rules", () => {
    const onValueChange = vi.fn();
    render(
      <Accordion items={items} value={[]} onValueChange={onValueChange} />,
    );

    openByBrowser("Third");
    expect(onValueChange).not.toHaveBeenCalled();
    expect(isOpen("Third")).toBe(false);

    openByBrowser("First");
    expect(onValueChange).toHaveBeenCalledWith(["a"]);
    expect(isOpen("First")).toBe(false);
  });
});
