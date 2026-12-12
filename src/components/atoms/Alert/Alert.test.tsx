import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Alert } from "./Alert";

describe("Alert", () => {
  it("interrupts only when something went wrong", () => {
    const { rerender } = render(<Alert tone="danger">Save failed</Alert>);
    expect(screen.getByRole("alert")).toHaveTextContent("Save failed");

    rerender(<Alert tone="success">Saved</Alert>);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Saved");
  });

  it("can go without an icon", () => {
    const { container } = render(<Alert icon={null}>Plain</Alert>);

    expect(container.querySelector("svg")).toBeNull();
  });

  it("closes only when it can be dismissed", async () => {
    const onDismiss = vi.fn();
    const { rerender } = render(<Alert>Saved</Alert>);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();

    rerender(<Alert onDismiss={onDismiss}>Saved</Alert>);
    await userEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(onDismiss).toHaveBeenCalledOnce();
  });
});
