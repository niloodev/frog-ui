import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";

import { UserMenu } from "./UserMenu";

it("opens what the person can do, and keeps the name when compact", async () => {
  const onSelect = vi.fn();
  const items = [{ label: "Sign out", onSelect }];
  const { rerender } = render(<UserMenu name="Ines Prado" items={items} />);

  await userEvent.click(screen.getByRole("button", { name: /Ines Prado/ }));
  expect(screen.getByRole("menu", { name: "Account" })).toBeVisible();
  await userEvent.click(screen.getByRole("menuitem", { name: "Sign out" }));
  expect(onSelect).toHaveBeenCalledOnce();

  rerender(<UserMenu compact name="Ines Prado" items={items} />);
  expect(
    screen.getByRole("button", { name: "Account: Ines Prado" }),
  ).toBeVisible();
});

it("says the status in words", () => {
  render(<UserMenu name="Ines Prado" status="busy" items={[]} />);

  expect(screen.getByRole("button")).toHaveAccessibleName(/Ines Prado.*, busy/);
});
