import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { Dialog } from "@/components/molecules/Dialog";

import { Toaster } from "./Toaster";
import { toast } from "./Toaster.store";

beforeEach(() => void vi.useFakeTimers());
afterEach(() => {
  act(() => toast.dismiss());
  vi.useRealTimers();
});

const list = () => document.querySelector<HTMLElement>(".frog-toaster")!;
const shown = (text: string) => within(list()).getByText(text);
const gone = (text: string) => within(list()).queryByText(text);
const after = (time: number) => act(() => vi.advanceTimersByTime(time));
const say = (...message: Parameters<typeof toast>) =>
  act(() => void toast(...message));

describe("Toaster", () => {
  it("shows a message from anywhere, and lets it go", () => {
    render(<Toaster />);

    say("Saved");
    expect(shown("Saved")).toBeVisible();
    after(5900);
    expect(shown("Saved")).toBeVisible();
    after(200);
    after(200);

    expect(gone("Saved")).toBeNull();
  });

  it("stops the clock while someone is looking", () => {
    render(<Toaster />);
    say({ title: "Saved", duration: 1000 });
    const region = screen.getByRole("region", { name: "Notifications" });

    after(600);
    fireEvent.pointerEnter(region);
    after(5000);
    expect(shown("Saved")).toBeVisible();
    fireEvent.pointerLeave(region);
    after(500);
    after(200);

    expect(gone("Saved")).toBeNull();
  });

  it("keeps a failure until someone closes it, and interrupts with it", () => {
    render(<Toaster />);

    say({ tone: "danger", title: "Not saved" });
    after(60_000);
    expect(screen.getByRole("alert")).toHaveTextContent("Not saved");
    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    after(200);

    expect(gone("Not saved")).toBeNull();
  });

  it("does the action once and leaves", () => {
    const onClick = vi.fn();
    render(<Toaster />);

    say({ title: "Deleted", action: { label: "Undo", onClick } });
    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    after(200);

    expect(onClick).toHaveBeenCalledOnce();
    expect(gone("Deleted")).toBeNull();
  });

  it("makes the others wait past the limit", () => {
    render(<Toaster limit={1} />);

    say({ title: "One", duration: 1000 });
    say({ title: "Two", duration: 1000 });
    expect(gone("Two")).toBeNull();
    after(1000);
    after(200);

    expect(shown("Two")).toBeVisible();
  });

  it("moves into the modal in front, where it can be pressed", () => {
    const { rerender } = render(
      <>
        <Dialog open title="Rename" />
        <Toaster />
      </>,
    );

    say("Saved");
    expect(screen.getByRole("dialog")).toContainElement(shown("Saved"));

    rerender(
      <>
        <Dialog open={false} title="Rename" />
        <Toaster />
      </>,
    );
    expect(shown("Saved").closest("dialog")).toBeNull();
  });

  it("goes on counting after the one in focus is closed", () => {
    render(
      <>
        <button>Before</button>
        <Toaster />
      </>,
    );
    act(() => screen.getByRole("button", { name: "Before" }).focus());

    say({ title: "One", duration: 1000 });
    const dismiss = screen.getByRole("button", { name: "Dismiss" });
    act(() => dismiss.focus());
    fireEvent.click(dismiss);
    after(200);
    expect(screen.getByRole("button", { name: "Before" })).toHaveFocus();

    say({ title: "Two", duration: 1000 });
    after(1000);
    after(200);
    expect(gone("Two")).toBeNull();
  });

  it("hands the focus to the next one", () => {
    render(<Toaster />);
    say({ title: "One", duration: Infinity });
    say({ title: "Two", duration: Infinity });
    const [first] = screen.getAllByRole("button", { name: "Dismiss" });

    act(() => first!.focus());
    fireEvent.click(first!);
    after(200);

    expect(screen.getByRole("button", { name: "Dismiss" })).toHaveFocus();
  });

  it("does its action once, however fast the fingers", () => {
    const onClick = vi.fn();
    render(<Toaster />);
    say({ title: "Deleted", action: { label: "Undo", onClick } });
    const undo = screen.getByRole("button", { name: "Undo" });

    fireEvent.click(undo);
    fireEvent.click(undo);

    expect(onClick).toHaveBeenCalledOnce();
  });

  it("waits for an answer when there is something to do", () => {
    render(<Toaster />);
    say({ title: "Deleted", action: { label: "Undo", onClick: vi.fn() } });

    after(60_000);

    expect(shown("Deleted")).toBeVisible();
  });

  it("leaves even when its action opens a modal", () => {
    const { rerender } = render(<Toaster />);
    const open = () =>
      rerender(
        <>
          <Toaster />
          <Dialog open title="Details" />
        </>,
      );
    say({
      tone: "danger",
      title: "Not saved",
      action: { label: "Details", onClick: open },
    });

    fireEvent.click(screen.getByRole("button", { name: "Details" }));
    after(200);
    after(200);

    expect(gone("Not saved")).toBeNull();
  });

  it("is read aloud from a region that was already there", () => {
    render(<Toaster />);
    const status = screen.getByRole("status");
    expect(status).toBeEmptyDOMElement();

    say({ title: "Saved", description: "Slot 1" });

    expect(status).toHaveTextContent("Saved Slot 1");
  });

  it("drops the oldest one waiting when too many pile up", () => {
    render(<Toaster limit={1} />);

    for (let count = 0; count < 40; count++)
      say({ title: `Failure ${count}`, duration: 1000 });
    expect(shown("Failure 0")).toBeVisible();
    after(1000);
    after(200);

    expect(shown("Failure 20")).toBeVisible();
  });
});
