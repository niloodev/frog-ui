import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { RadioGroup } from "./RadioGroup";

const options = [
  { value: "calm", label: "Calm", description: "No herons" },
  { value: "wild", label: "Wild" },
  { value: "heron", label: "Heron", disabled: true },
];

describe("RadioGroup", () => {
  it("is a named group that moves with the arrows", async () => {
    const onValueChange = vi.fn();
    render(
      <RadioGroup
        label="Difficulty"
        hint="Change it later"
        options={options}
        defaultValue="calm"
        onValueChange={onValueChange}
      />,
    );
    const group = screen.getByRole("radiogroup", { name: "Difficulty" });
    expect(group).toHaveAccessibleDescription("Change it later");
    expect(
      screen.getByRole("radio", { name: /^Calm/ }),
    ).toHaveAccessibleDescription("No herons");

    await userEvent.tab();
    await userEvent.keyboard("{ArrowDown}");

    expect(screen.getByRole("radio", { name: "Wild" })).toBeChecked();
    expect(onValueChange).toHaveBeenCalledWith("wild");
  });

  it("follows the parent when controlled", async () => {
    render(<RadioGroup label="Difficulty" options={options} value="calm" />);

    await userEvent.click(screen.getByRole("radio", { name: "Wild" }));

    expect(screen.getByRole("radio", { name: /^Calm/ })).toBeChecked();
  });

  it("sends its value and goes back on reset", async () => {
    render(
      <form aria-label="Game">
        <RadioGroup
          label="Difficulty"
          name="level"
          options={options}
          defaultValue="calm"
        />
        <button type="reset">Reset</button>
      </form>,
    );
    const form = screen.getByRole<HTMLFormElement>("form");
    await userEvent.click(screen.getByRole("radio", { name: "Wild" }));
    expect(new FormData(form).get("level")).toBe("wild");

    await userEvent.click(screen.getByRole("button", { name: "Reset" }));

    expect(new FormData(form).get("level")).toBe("calm");
  });

  it("announces what is wrong", () => {
    render(
      <RadioGroup label="Difficulty" options={options} error="Pick one" />,
    );

    expect(screen.getByRole("radiogroup")).toBeInvalid();
    expect(screen.getByRole("alert")).toHaveTextContent("Pick one");
  });
});
