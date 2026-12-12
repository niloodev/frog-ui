import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { PinInput } from "./PinInput";

describe("PinInput", () => {
  it("is one field that keeps only what fits", async () => {
    const onComplete = vi.fn();
    render(<PinInput label="Code" length={4} onComplete={onComplete} />);
    const field = screen.getByRole("textbox", { name: "Code" });

    await userEvent.click(field);
    await userEvent.paste(" 20-48 17");

    expect(field).toHaveValue("2048");
    expect(onComplete).toHaveBeenCalledExactlyOnceWith("2048");
  });

  it("takes letters in capitals", async () => {
    render(<PinInput label="Invite" characters="letters" length={4} />);

    await userEvent.type(screen.getByRole("textbox"), "fr0g");

    expect(screen.getByRole("textbox")).toHaveValue("FR0G");
  });

  it("lets a whole code take the place of the old one", async () => {
    render(<PinInput label="Code" defaultValue="204817" />);
    const field = screen.getByRole<HTMLInputElement>("textbox");

    await userEvent.click(field);
    await userEvent.paste("987 654");
    expect(field).toHaveValue("987654");

    field.setSelectionRange(1, 3);
    fireEvent.select(field);
    expect([field.selectionStart, field.selectionEnd]).toEqual([0, 6]);
    await userEvent.keyboard("{Backspace}");
    expect(field).toHaveValue("");
  });

  it("announces the error", () => {
    render(<PinInput label="Code" error="Expired" />);

    expect(screen.getByRole("textbox")).toBeInvalid();
    expect(screen.getByRole("textbox")).toHaveAccessibleDescription("Expired");
  });
});
