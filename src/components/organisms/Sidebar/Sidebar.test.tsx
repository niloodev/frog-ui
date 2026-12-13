import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";

import { InboxIcon } from "@/components/atoms";

import { Sidebar } from "./Sidebar";

const sections = [
  { items: [{ id: "inbox", label: "Inbox", icon: <InboxIcon /> }] },
];

it("folds into icons that keep their names", async () => {
  const onCollapsedChange = vi.fn();
  const onSelect = vi.fn();
  render(
    <Sidebar
      collapsible
      label="Pond"
      sections={sections}
      header={(collapsed) => (collapsed ? "P" : "POND")}
      onCollapsedChange={onCollapsedChange}
      onSelect={onSelect}
    />,
  );
  expect(screen.getByText("POND")).toBeVisible();

  await userEvent.click(screen.getByRole("button", { name: "Hide the names" }));
  expect(onCollapsedChange).toHaveBeenCalledWith(true);
  expect(screen.getByText("P")).toBeVisible();

  await userEvent.click(screen.getByRole("button", { name: "Inbox" }));
  expect(onSelect).toHaveBeenCalledWith("inbox");
  expect(screen.getByRole("button", { name: "Show the names" })).toBeVisible();
});

it("folds only when the parent agrees", async () => {
  const onCollapsedChange = vi.fn();
  render(
    <Sidebar
      collapsible
      collapsed={false}
      label="Pond"
      sections={sections}
      onCollapsedChange={onCollapsedChange}
    />,
  );

  await userEvent.click(screen.getByRole("button", { name: "Hide the names" }));

  expect(onCollapsedChange).toHaveBeenCalledWith(true);
  expect(screen.getByRole("button", { name: "Hide the names" })).toBeVisible();
});
