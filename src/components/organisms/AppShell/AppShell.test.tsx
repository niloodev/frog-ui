import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { Sidebar } from "@/components/organisms/Sidebar";

import { AppShell } from "./AppShell";

const sidebar = (
  <Sidebar
    label="Places"
    sections={[{ items: [{ id: "saves", label: "Saves", href: "#saves" }] }]}
  />
);

describe("AppShell", () => {
  it("has one main, and a link that jumps to it", async () => {
    render(<AppShell footer="Foot">Page</AppShell>);

    await userEvent.tab();
    expect(
      screen.getByRole("link", { name: "Skip to the content" }),
    ).toHaveFocus();
    await userEvent.keyboard("{Enter}");

    expect(screen.getByRole("main")).toHaveFocus();
    expect(screen.getByRole("contentinfo")).toHaveTextContent("Foot");
    expect(screen.queryByRole("button", { name: "Menu" })).toBeNull();
  });

  it("puts the places in a drawer that closes when one is chosen", async () => {
    render(<AppShell sidebar={sidebar}>Page</AppShell>);

    await userEvent.click(screen.getByRole("button", { name: "Menu" }));
    const drawer = screen.getByRole("dialog", { name: "Menu" });
    const link = drawer.querySelector("a")!;
    expect(link).toHaveTextContent("Saves");
    await userEvent.click(link);

    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("shows the names in the drawer even when the sidebar is folded", async () => {
    render(
      <AppShell
        sidebar={
          <Sidebar
            collapsible
            collapsed
            label="Places"
            sections={[{ items: [{ id: "saves", label: "Saves" }] }]}
          />
        }
      >
        Page
      </AppShell>,
    );

    await userEvent.click(screen.getByRole("button", { name: "Menu" }));

    const drawer = within(screen.getByRole("dialog", { name: "Menu" }));
    expect(drawer.getByText("Saves")).toBeVisible();
    expect(drawer.queryByRole("button", { name: "Show the names" })).toBeNull();
  });

  it("hands its bar the attributes of a window without a frame", () => {
    render(
      <AppShell
        brand="POND"
        topbarProps={{ flush: true, "data-tauri-drag-region": true }}
      >
        Page
      </AppShell>,
    );

    const bar = screen.getByRole("banner");
    expect(bar).toHaveAttribute("data-flush");
    expect(bar).toHaveAttribute("data-tauri-drag-region");
    expect(bar).toHaveClass("frog-topbar--sticky");
  });
});
