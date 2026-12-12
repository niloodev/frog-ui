import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { AlertDialog } from "./AlertDialog";

describe("AlertDialog", () => {
  it("starts on the safe answer and does nothing when it is taken", async () => {
    const onConfirm = vi.fn();
    render(<AlertDialog defaultOpen title="Delete?" onConfirm={onConfirm} />);
    const cancel = screen.getByRole("button", { name: "Cancel" });

    expect(screen.getByRole("alertdialog", { name: "Delete?" })).toBeVisible();
    expect(cancel).toHaveFocus();
    await userEvent.click(cancel);

    expect(onConfirm).not.toHaveBeenCalled();
    expect(screen.queryByRole("alertdialog")).toBeNull();
  });

  it("waits for the work before it closes", async () => {
    let finish = () => {};
    const onConfirm = () =>
      new Promise<void>((resolve) => {
        finish = resolve;
      });
    render(<AlertDialog defaultOpen title="Delete?" onConfirm={onConfirm} />);

    await userEvent.click(screen.getByRole("button", { name: "Confirm" }));
    expect(screen.getByRole("button", { name: "Confirm" })).toHaveAttribute(
      "aria-busy",
      "true",
    );
    await act(async () => finish());

    expect(screen.queryByRole("alertdialog")).toBeNull();
  });

  it("stays open and says what went wrong", async () => {
    const onError = vi.fn();
    const failure = new Error("offline");
    render(
      <AlertDialog
        defaultOpen
        title="Delete?"
        onConfirm={() => Promise.reject(failure)}
        onError={onError}
      />,
    );

    await userEvent.click(screen.getByRole("button", { name: "Confirm" }));

    expect(onError).toHaveBeenCalledWith(failure);
    expect(screen.getByRole("alertdialog")).toBeVisible();
    expect(screen.getByRole("button", { name: "Confirm" })).not.toHaveAttribute(
      "aria-busy",
    );
  });
});
