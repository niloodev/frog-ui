import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Combobox } from "./Combobox";

const options = [
  { value: "north", label: "North pond" },
  { value: "moon", label: "Moon lake", disabled: true },
  { value: "sao", label: "São Tomé marsh" },
];

describe("Combobox", () => {
  it("finds by typing, accents aside, and picks with Enter", async () => {
    const onValueChange = vi.fn();
    render(
      <Combobox label="Pond" options={options} onValueChange={onValueChange} />,
    );
    const field = screen.getByRole("combobox", { name: "Pond" });

    await userEvent.type(field, "sao");
    expect(screen.getAllByRole("option")).toHaveLength(1);
    expect(field).toHaveAttribute(
      "aria-activedescendant",
      screen.getByRole("option").id,
    );
    await userEvent.keyboard("{Enter}");

    expect(field).toHaveValue("São Tomé marsh");
    expect(onValueChange).toHaveBeenCalledWith("sao");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("skips what is off and goes around", async () => {
    render(<Combobox label="Pond" options={options} />);
    const field = screen.getByRole("combobox");

    await userEvent.tab();
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    expect(field).toHaveAttribute(
      "aria-activedescendant",
      screen.getByRole("option", { name: "São Tomé marsh" }).id,
    );

    await userEvent.keyboard("{ArrowDown}");
    expect(field).toHaveAttribute(
      "aria-activedescendant",
      screen.getByRole("option", { name: "North pond" }).id,
    );
  });

  it("goes back to the choice when nothing was picked", async () => {
    render(<Combobox label="Pond" options={options} defaultValue="north" />);
    const field = screen.getByRole("combobox");

    await userEvent.type(field, "zzz");
    expect(screen.getByRole("status")).toHaveTextContent("Nothing found");
    await userEvent.keyboard("{Escape}");

    expect(field).toHaveValue("North pond");
  });

  it("sends the value, not the label, and can be cleared", async () => {
    render(
      <form aria-label="Home">
        <Combobox
          label="Pond"
          name="pond"
          options={options}
          defaultValue="north"
        />
      </form>,
    );
    const form = screen.getByRole<HTMLFormElement>("form");
    expect(new FormData(form).get("pond")).toBe("north");

    await userEvent.click(screen.getByRole("button", { name: "Clear" }));

    expect(new FormData(form).get("pond")).toBe("");
    expect(screen.getByRole("combobox")).toHaveFocus();
  });

  it("picks with the pointer", async () => {
    render(<Combobox label="Pond" options={options} />);

    await userEvent.click(screen.getByRole("combobox"));
    await userEvent.click(screen.getByRole("option", { name: "North pond" }));

    expect(screen.getByRole("combobox")).toHaveValue("North pond");
  });
});
