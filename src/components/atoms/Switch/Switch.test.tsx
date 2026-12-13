import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Switch } from "./Switch";

describe("Switch", () => {
  it("turns on with the space key", async () => {
    const onCheckedChange = vi.fn();
    render(<Switch label="Scanlines" onCheckedChange={onCheckedChange} />);

    await userEvent.tab();
    await userEvent.keyboard(" ");

    expect(screen.getByRole("switch", { name: "Scanlines" })).toBeChecked();
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it("only asks for the change when controlled", async () => {
    const onCheckedChange = vi.fn();
    render(
      <Switch
        label="Sound"
        checked={false}
        onCheckedChange={onCheckedChange}
      />,
    );

    await userEvent.click(screen.getByRole("switch"));

    expect(onCheckedChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("switch")).not.toBeChecked();
  });

  it("does nothing while disabled", async () => {
    const onCheckedChange = vi.fn();
    render(<Switch label="Sound" disabled onCheckedChange={onCheckedChange} />);

    await userEvent.click(screen.getByRole("switch"));

    expect(onCheckedChange).not.toHaveBeenCalled();
  });

  it("is named by its label alone, and described by the description", () => {
    render(<Switch label="Sound" description="Plays a click on every key" />);

    const control = screen.getByRole("switch", { name: "Sound" });
    expect(control).toHaveAccessibleDescription("Plays a click on every key");
  });

  it("keeps a name given by aria-label", () => {
    render(<Switch label="Sound" aria-label="Key sound" />);

    expect(screen.getByRole("switch", { name: "Key sound" })).toBeVisible();
  });
});
