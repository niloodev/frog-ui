import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { PasswordInput } from "./PasswordInput";

describe("PasswordInput", () => {
  it("shows and hides what was typed", async () => {
    render(<PasswordInput label="Password" defaultValue="ribbit" />);
    const field = screen.getByLabelText("Password");
    const eye = screen.getByRole("button", { name: "Show password" });
    expect(field).toHaveAttribute("type", "password");

    await userEvent.click(eye);

    expect(field).toHaveAttribute("type", "text");
    expect(eye).toHaveAttribute("aria-pressed", "true");
  });

  it("warns about Caps Lock until the field is left", async () => {
    render(<PasswordInput label="Password" hint="12 or more" />);
    const field = screen.getByLabelText("Password");

    await userEvent.type(field, "{CapsLock}a");
    expect(field).toHaveAccessibleDescription("Caps Lock is on");

    await userEvent.tab();
    expect(field).toHaveAccessibleDescription("12 or more");
  });
});
