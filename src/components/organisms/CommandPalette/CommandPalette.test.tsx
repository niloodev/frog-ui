import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Dialog } from "@/components/molecules";

import { CommandPalette } from "./CommandPalette";
import { findCommands } from "./CommandPalette.utils";

const labels = () =>
  screen.getAllByRole("option").map((option) => option.textContent.trim());

describe("CommandPalette", () => {
  it("opens with the keys, finds by typing and runs with Enter", async () => {
    const onSelect = vi.fn();
    render(
      <CommandPalette
        items={[
          { id: "a", label: "Open inbox" },
          { id: "b", label: "Change the phosphor", onSelect },
        ]}
      />,
    );
    expect(screen.queryByRole("dialog")).toBeNull();

    await userEvent.keyboard("{Control>}k{/Control}");
    expect(screen.getByRole("combobox", { name: "Commands" })).toHaveFocus();
    await userEvent.keyboard("phos");
    expect(labels()).toEqual(["Change the phosphor"]);
    await userEvent.keyboard("{Enter}");

    expect(onSelect).toHaveBeenCalledOnce();
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("walks around, follows links and starts over next time", async () => {
    render(
      <CommandPalette
        items={[
          { id: "a", label: "Inbox" },
          { id: "b", label: "Saves", href: "#saves" },
        ]}
      />,
    );

    await userEvent.keyboard("{Control>}k{/Control}s{ArrowUp}");
    expect(screen.getByRole("option", { selected: true })).toHaveTextContent(
      "Saves",
    );
    await userEvent.keyboard("{Enter}");
    expect(window.location.hash).toBe("#saves");

    await userEvent.keyboard("{Control>}k{/Control}");
    expect(screen.getByRole("combobox")).toHaveValue("");
    expect(labels()).toEqual(["Inbox", "Saves"]);
  });

  it("says when there is nothing, and how many are left out", async () => {
    const items = Array.from({ length: 8 }, (_, index) => ({
      id: `${index}`,
      label: `Frog ${index}`,
    }));
    render(<CommandPalette defaultOpen items={items} limit={5} />);
    expect(screen.getByRole("status")).toHaveTextContent(
      "3 more. Keep typing.",
    );

    await userEvent.keyboard("heron");

    expect(screen.queryByRole("option")).toBeNull();
    expect(screen.getByRole("status")).toHaveTextContent("Nothing found");
  });

  it("waits for its turn behind another modal", () => {
    render(
      <>
        <Dialog open title="Rename" />
        <CommandPalette items={[]} />
      </>,
    );

    fireEvent.keyDown(document.body, { key: "k", ctrlKey: true });

    expect(screen.queryByRole("combobox")).toBeNull();
  });
});

describe("the keys of CommandPalette", () => {
  const press = (init: KeyboardEventInit) =>
    fireEvent.keyDown(document.body, { ctrlKey: true, ...init });

  it("can be others", () => {
    render(<CommandPalette items={[]} hotkey="p" />);

    press({ key: "k" });
    expect(screen.queryByRole("dialog")).toBeNull();
    press({ key: "p" });
    expect(screen.getByRole("dialog")).toBeVisible();
  });

  it("can be none", () => {
    render(<CommandPalette items={[]} hotkey={null} />);

    press({ key: "k" });

    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("ask the parent when it owns the palette", () => {
    const onOpenChange = vi.fn();
    render(
      <CommandPalette items={[]} open={false} onOpenChange={onOpenChange} />,
    );

    press({ key: "k" });

    expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(true);
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("open only one of two", () => {
    render(
      <>
        <CommandPalette items={[]} label="First" />
        <CommandPalette items={[]} label="Second" />
      </>,
    );

    press({ key: "k" });

    expect(screen.getAllByRole("dialog")).toHaveLength(1);
  });

  it("leave alone who already took them, and who is composing", () => {
    render(<CommandPalette items={[]} />);
    const take = (event: Event) => event.preventDefault();

    document.body.addEventListener("keydown", take);
    press({ key: "k" });
    document.body.removeEventListener("keydown", take);
    press({ key: "k", isComposing: true });

    expect(screen.queryByRole("dialog")).toBeNull();
  });
});

describe("findCommands", () => {
  it("does not choke on a whole document pasted by mistake", () => {
    const items = Array.from({ length: 500 }, (_, index) => ({
      id: `${index}`,
      label: `Frog number ${index}`,
      keywords: ["a", "b", "c"],
    }));
    const start = performance.now();

    findCommands(items, "a b c frog ".repeat(30_000));

    expect(performance.now() - start).toBeLessThan(1000);
  });

  it("puts the start of a word before the middle of another", () => {
    const menus = ["SegmentedControl", "DropdownMenu", "Menubar"];
    const items = menus.map((label) => ({ id: label, label }));

    expect(findCommands(items, "men").map((item) => item.id)).toEqual([
      "Menubar",
      "DropdownMenu",
      "SegmentedControl",
    ]);
  });

  it("keeps some items out until they are searched", () => {
    const items = [
      { id: "1", label: "Inbox" },
      { id: "2", label: "Light the amber phosphor", searchOnly: true },
    ];

    expect(findCommands(items, "")).toHaveLength(1);
    expect(findCommands(items, "amber")).toHaveLength(1);
  });

  const items = [
    { id: "1", label: "Breadcrumb", group: "Navigation" },
    { id: "2", label: "Card" },
    { id: "3", label: "São Tomé card", keywords: ["marsh"] },
  ];
  const find = (query: string) =>
    findCommands(items, query).map((item) => item.id);

  it.each([
    ["", ["1", "2", "3"]],
    ["card", ["2", "3"]],
    ["sao", ["3"]],
    ["navi", ["1"]],
    ["marsh card", ["3"]],
    ["tome", ["3"]],
    ["crumb", ["1"]],
    ["brdcrb", ["1"]],
    ["zzz", []],
  ])("%j finds %j", (query, expected) => {
    expect(find(query)).toEqual(expected);
  });
});
