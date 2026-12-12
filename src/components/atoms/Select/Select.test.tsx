import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Select } from "./Select";

describe("Select", () => {
  it("takes strings or objects and reports the value", async () => {
    const onValueChange = vi.fn();
    render(
      <Select
        label="Sort by"
        options={["Recent", { value: "az", label: "A to Z" }]}
        onValueChange={onValueChange}
      />,
    );

    await userEvent.selectOptions(
      screen.getByRole("combobox", { name: "Sort by" }),
      "A to Z",
    );

    expect(onValueChange).toHaveBeenCalledWith("az");
  });

  it("starts at the placeholder, which is not an answer", () => {
    render(
      <Select label="Region" placeholder="Choose one" options={["PAL"]} />,
    );

    expect(screen.getByRole("combobox")).toHaveValue("");
  });
});
