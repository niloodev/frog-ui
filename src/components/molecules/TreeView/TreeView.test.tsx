import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { TreeView } from "./TreeView";

const items = [
  {
    id: "pond",
    label: "pond",
    children: [
      { id: "saves", label: "saves", children: [] },
      { id: "song", label: "São João.mid" },
      { id: "heron", label: "heron.txt", disabled: true },
    ],
  },
  { id: "readme", label: "README.md" },
];
const line = (name: string) => screen.getByRole("treeitem", { name });

describe("TreeView", () => {
  it("walks, opens and closes with the arrows", async () => {
    render(<TreeView label="Files" items={items} />);

    await userEvent.tab();
    expect(line("pond")).toHaveFocus();
    expect(line("pond")).toHaveAttribute("aria-expanded", "false");

    await userEvent.keyboard("{ArrowRight}");
    expect(line("pond")).toHaveAttribute("aria-expanded", "true");
    expect(line("saves")).toHaveAttribute("aria-level", "2");
    await userEvent.keyboard("{ArrowRight}{ArrowDown}");
    expect(line("São João.mid")).toHaveFocus();
    await userEvent.keyboard("{ArrowLeft}");
    expect(line("pond")).toHaveFocus();
    await userEvent.keyboard("{End}");
    expect(line("README.md")).toHaveFocus();

    await userEvent.keyboard("{Home}{ArrowLeft}");
    expect(screen.queryByRole("treeitem", { name: "saves" })).toBeNull();
  });

  it("finds by typing, whatever the accents", async () => {
    render(<TreeView label="Files" items={items} defaultExpanded={["pond"]} />);

    await userEvent.tab();
    await userEvent.keyboard("sao");

    expect(line("São João.mid")).toHaveFocus();
  });

  it("chooses with Enter or the pointer, but not what is off", async () => {
    const onSelect = vi.fn();
    render(
      <TreeView
        label="Files"
        items={items}
        defaultExpanded={["pond"]}
        onSelect={onSelect}
      />,
    );

    await userEvent.click(screen.getByText("heron.txt"));
    expect(onSelect).not.toHaveBeenCalled();

    await userEvent.click(screen.getByText("São João.mid"));
    expect(onSelect).toHaveBeenLastCalledWith("song");
    expect(line("São João.mid")).toHaveAttribute("aria-selected", "true");

    line("São João.mid").focus();
    await userEvent.keyboard("{End}{Enter}");
    expect(onSelect).toHaveBeenLastCalledWith("readme");
  });

  it("obeys the parent, and keeps one stop for Tab", async () => {
    const onExpandedChange = vi.fn();
    render(
      <TreeView
        label="Files"
        items={items}
        expanded={[]}
        selected="song"
        onExpandedChange={onExpandedChange}
      />,
    );

    expect(line("pond")).toHaveAttribute("tabindex", "0");
    expect(line("README.md")).toHaveAttribute("tabindex", "-1");
    await userEvent.click(screen.getByText("pond"));

    expect(onExpandedChange).toHaveBeenCalledWith(["pond"]);
    expect(line("pond")).toHaveAttribute("aria-expanded", "false");
  });

  it("marks the closed folder that holds the chosen line", () => {
    render(<TreeView label="Files" items={items} defaultSelected="song" />);

    expect(line("pond")).toHaveAttribute("data-holds");
    expect(line("README.md")).not.toHaveAttribute("data-holds");
  });
});
