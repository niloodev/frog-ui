import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";

import { InfoRow } from "./InfoRow";

it("is a button only when there is something to do", async () => {
  const onSelect = vi.fn();
  const { rerender } = render(<InfoRow label="Tape" value="Kelp" />);
  expect(screen.queryByRole("button")).toBeNull();

  rerender(<InfoRow label="Tape" value="Kelp" onSelect={onSelect} />);
  await userEvent.click(screen.getByRole("button", { name: "Tape Kelp" }));

  expect(onSelect).toHaveBeenCalledOnce();
});
