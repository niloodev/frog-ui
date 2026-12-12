import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Input } from "./Input";

describe("Input", () => {
  it("ties the label and the hint to the control", () => {
    render(<Input label="Name" hint="Shown to other players" />);
    const input = screen.getByRole("textbox", { name: "Name" });

    expect(input).toHaveAccessibleDescription("Shown to other players");
    expect(input).not.toBeInvalid();
  });

  it("announces the error in place of the hint", () => {
    render(<Input label="Name" hint="Any name" error="Type a name" />);

    expect(screen.getByRole("textbox")).toBeInvalid();
    expect(screen.getByRole("textbox")).toHaveAccessibleDescription(
      "Type a name",
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Type a name");
  });

  it("reports the value and still calls onChange", async () => {
    const onChange = vi.fn();
    const onValueChange = vi.fn();
    render(
      <Input label="Name" onChange={onChange} onValueChange={onValueChange} />,
    );

    await userEvent.type(screen.getByRole("textbox"), "ab");

    expect(onChange).toHaveBeenCalledTimes(2);
    expect(onValueChange).toHaveBeenLastCalledWith("ab");
  });

  it("keeps a description of its own beside the message", () => {
    render(
      <>
        <Input label="Name" error="Type a name" aria-describedby="rules" />
        <p id="rules">Three letters or more.</p>
      </>,
    );

    expect(screen.getByRole("textbox")).toHaveAccessibleDescription(
      "Three letters or more. Type a name",
    );
  });
});
