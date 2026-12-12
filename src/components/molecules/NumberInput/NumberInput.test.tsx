import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { NumberInput } from "./NumberInput";

describe("NumberInput", () => {
  it("steps with the arrows and the buttons, inside the limits", async () => {
    const onValueChange = vi.fn();
    render(
      <NumberInput
        label="Cache"
        defaultValue={0.1}
        step={0.2}
        max={0.4}
        onValueChange={onValueChange}
      />,
    );
    const field = screen.getByRole("spinbutton", { name: "Cache" });

    await userEvent.type(field, "{ArrowUp}");
    expect(onValueChange).toHaveBeenLastCalledWith(0.3);

    await userEvent.click(screen.getByRole("button", { name: "Increase" }));
    expect(field).toHaveValue(0.4);
    expect(screen.getByRole("button", { name: "Increase" })).toBeDisabled();
  });

  it("lets a number be typed and only then holds it to the limits", async () => {
    const onValueChange = vi.fn();
    render(
      <NumberInput
        label="Lives"
        defaultValue={3}
        min={1}
        max={9}
        onValueChange={onValueChange}
      />,
    );
    const field = screen.getByRole("spinbutton");

    await userEvent.clear(field);
    expect(onValueChange).toHaveBeenLastCalledWith(null);
    await userEvent.type(field, "25");
    expect(field).toHaveValue(25);
    await userEvent.tab();

    expect(field).toHaveValue(9);
    expect(onValueChange).toHaveBeenLastCalledWith(9);
  });

  it("follows the parent when controlled", () => {
    const { rerender } = render(<NumberInput label="Lives" value={3} />);
    rerender(<NumberInput label="Lives" value={5} />);

    expect(screen.getByRole("spinbutton")).toHaveValue(5);
  });

  it("does not step while read only", async () => {
    render(<NumberInput label="Lives" defaultValue={3} readOnly />);

    await userEvent.type(screen.getByRole("spinbutton"), "{ArrowUp}");

    expect(screen.getByRole("spinbutton")).toHaveValue(3);
  });
});
