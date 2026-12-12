import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { IconButton } from "./IconButton";

describe("IconButton", () => {
  it("uses the label as its name and handles clicks", async () => {
    const onClick = vi.fn();
    render(<IconButton label="Close" icon={<svg />} onClick={onClick} />);

    await userEvent.click(screen.getByRole("button", { name: "Close" }));

    expect(onClick).toHaveBeenCalledOnce();
  });

  it("is a toggle only when pressed is set", () => {
    const { rerender } = render(<IconButton label="Pin" icon={<svg />} />);
    expect(screen.getByRole("button")).not.toHaveAttribute("aria-pressed");

    rerender(<IconButton label="Pin" icon={<svg />} pressed />);
    expect(screen.getByRole("button", { pressed: true })).toBeInTheDocument();
  });
});
