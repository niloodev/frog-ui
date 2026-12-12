import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Tag } from "./Tag";

describe("Tag", () => {
  it("has no button unless it is removable", () => {
    render(<Tag>RPG</Tag>);

    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("names the remove button after the tag", async () => {
    const onRemove = vi.fn();
    render(<Tag onRemove={onRemove}>RPG</Tag>);

    await userEvent.click(screen.getByRole("button", { name: "Remove RPG" }));

    expect(onRemove).toHaveBeenCalledOnce();
  });
});
