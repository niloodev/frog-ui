import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { ColorPicker } from "./ColorPicker";
import { readColor, toHex, toHsv } from "./ColorPicker.utils";

const field = () => screen.getByRole("textbox", { name: "Phosphor" });

describe("ColorPicker", () => {
  it("puts an action of its own before the button of the colors", async () => {
    const onClear = vi.fn();
    const { rerender } = render(
      <ColorPicker
        label="Phosphor"
        suffix={<button onClick={onClear}>Clear</button>}
      />,
    );
    const clear = screen.getByRole("button", { name: "Clear" });

    expect(clear.nextElementSibling).toHaveAccessibleName("Open the colors");
    await userEvent.click(clear);
    expect(onClear).toHaveBeenCalledOnce();

    rerender(
      <ColorPicker inline label="Phosphor" suffix={<button>Clear</button>} />,
    );
    expect(screen.getByRole("button", { name: "Clear" })).toBeVisible();
  });

  it("only tells whole colors, whatever the way they are typed", async () => {
    const onValueChange = vi.fn();
    render(<ColorPicker label="Phosphor" onValueChange={onValueChange} />);

    await userEvent.type(field(), "3BF");
    expect(onValueChange.mock.calls).toEqual([["#33bbff"]]);
    expect(field()).toHaveValue("3BF");

    await userEvent.tab();
    expect(field()).toHaveValue("#33bbff");
  });

  it("explains what is not a color, and forgives as soon as it changes", async () => {
    render(<ColorPicker label="Phosphor" />);

    await userEvent.type(field(), "greenish{Enter}");
    expect(field()).toHaveAccessibleDescription("Use a code such as #3bf08c");
    expect(field()).toBeInvalid();

    await userEvent.type(field(), "!");
    expect(field()).not.toBeInvalid();
  });

  it("picks with the arrows and keeps the hue of a gray", async () => {
    const onValueChange = vi.fn();
    render(
      <ColorPicker
        inline
        label="Phosphor"
        defaultValue="#0000ff"
        onValueChange={onValueChange}
      />,
    );
    const shade = screen.getByRole("slider", { name: "Shade" });
    expect(shade).toHaveAttribute(
      "aria-valuetext",
      "Saturation 100%, brightness 100%",
    );

    shade.focus();
    await userEvent.keyboard("{Home}");
    expect(onValueChange).toHaveBeenLastCalledWith("#ffffff");
    await userEvent.keyboard("{End}");
    expect(onValueChange).toHaveBeenLastCalledWith("#0000ff");

    fireEvent.change(screen.getByRole("slider", { name: "Hue" }), {
      target: { value: "120" },
    });
    expect(onValueChange).toHaveBeenLastCalledWith("#00ff00");
  });

  it("marks the ready color that is on, and follows the parent", async () => {
    const onValueChange = vi.fn();
    const props = { inline: true, label: "Phosphor", onValueChange };
    const swatches = ["#4DEA8A", "#5b9cff", "nonsense"];
    const { rerender } = render(
      <ColorPicker {...props} swatches={swatches} value="#4dea8a" />,
    );
    expect(screen.getAllByRole("button")).toHaveLength(2);
    expect(screen.getByRole("button", { name: "#4dea8a" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    await userEvent.click(screen.getByRole("button", { name: "#5b9cff" }));
    expect(onValueChange).toHaveBeenCalledWith("#5b9cff");
    expect(field()).toHaveValue("#4dea8a");

    rerender(<ColorPicker {...props} swatches={swatches} value="#5b9cff" />);
    expect(field()).toHaveValue("#5b9cff");
  });

  it("goes back to the start with the form", async () => {
    render(
      <form data-testid="form">
        <ColorPicker label="Phosphor" name="color" defaultValue="#4dea8a" />
      </form>,
    );
    const form = screen.getByTestId<HTMLFormElement>("form");

    await userEvent.clear(field());
    await userEvent.type(field(), "#fff");
    expect(new FormData(form).get("color")).toBe("#fff");
    await userEvent.tab();
    expect(new FormData(form).get("color")).toBe("#ffffff");

    fireEvent.reset(form);
    expect(field()).toHaveValue("#4dea8a");
  });

  it("puts the focus on the colors when they open", async () => {
    render(<ColorPicker label="Phosphor" defaultValue="#4dea8a" />);

    await userEvent.click(
      screen.getByRole("button", { name: "Open the colors" }),
    );

    expect(screen.getByRole("dialog", { name: "Colors" })).toBeVisible();
    expect(screen.getByRole("slider", { name: "Shade" })).toHaveFocus();
  });

  it("does not move when it is off", async () => {
    const onValueChange = vi.fn();
    render(
      <ColorPicker
        disabled
        inline
        label="Phosphor"
        defaultValue="#4dea8a"
        swatches={["#5b9cff"]}
        onValueChange={onValueChange}
      />,
    );

    fireEvent.keyDown(screen.getByRole("slider", { name: "Shade" }), {
      key: "Home",
    });
    await userEvent.click(screen.getByRole("button", { name: "#5b9cff" }));

    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("takes the first Enter to settle what was typed, not to send", async () => {
    const onSubmit = vi.fn((event: { preventDefault: () => void }) =>
      event.preventDefault(),
    );
    render(
      <form onSubmit={onSubmit}>
        <ColorPicker label="Phosphor" />
      </form>,
    );

    await userEvent.type(field(), "#e16bd0{Enter}");
    expect(onSubmit).not.toHaveBeenCalled();
    await userEvent.keyboard("{Enter}");
    expect(onSubmit).toHaveBeenCalledOnce();
  });
});

describe("colors", () => {
  it.each(["#000000", "#ffffff", "#808080", "#4dea8a", "#ea6bd6", "#07080a"])(
    "%s survives the trip",
    (hex) => expect(toHex(toHsv(hex))).toBe(hex),
  );

  it.each([
    ["#FFF", "#ffffff"],
    [" 4dea8a ", "#4dea8a"],
    ["#4dea8", undefined],
    ["red;position:fixed", undefined],
  ])("reads %j as %j", (text, expected) =>
    expect(readColor(text)).toBe(expected),
  );

  it("reads a ready color by its name when it has one", async () => {
    const onValueChange = vi.fn();
    render(
      <ColorPicker
        label="Game color"
        inline
        swatches={[{ value: "#A06BFF", label: "Purple" }, "#4dea8a"]}
        onValueChange={onValueChange}
      />,
    );
    const ready = screen.getByRole("group", { name: "Ready colors" });

    await userEvent.click(
      within(ready).getByRole("button", { name: "Purple" }),
    );
    expect(onValueChange).toHaveBeenLastCalledWith("#a06bff");
    expect(
      within(ready).getByRole("button", { name: "Purple" }),
    ).toHaveAttribute("aria-pressed", "true");
    expect(
      within(ready).getByRole("button", { name: "#4dea8a" }),
    ).toBeInTheDocument();
  });
});
