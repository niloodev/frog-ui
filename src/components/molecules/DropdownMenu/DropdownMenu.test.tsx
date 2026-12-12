import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Button } from "@/components/atoms";
import { Tooltip } from "@/components/molecules/Tooltip";

import { DropdownMenu } from "./DropdownMenu";

describe("DropdownMenu", () => {
  it("opens with the arrow, walks the items and gives the focus back", async () => {
    const onSelect = vi.fn();
    render(
      <DropdownMenu
        label="Save"
        trigger={<Button>More</Button>}
        items={[
          { label: "Copy", onSelect },
          { type: "separator" },
          { label: "Delete" },
        ]}
      />,
    );
    const trigger = screen.getByRole("button", { name: "More" });

    trigger.focus();
    await userEvent.keyboard("{ArrowDown}");
    expect(screen.getByRole("menu", { name: "Save" })).toBeVisible();
    expect(screen.getByRole("menuitem", { name: "Copy" })).toHaveFocus();
    await userEvent.keyboard("{ArrowUp}");
    expect(screen.getByRole("menuitem", { name: "Delete" })).toHaveFocus();
    await userEvent.keyboard("{Home}{Enter}");

    expect(onSelect).toHaveBeenCalledOnce();
    expect(screen.queryByRole("menu")).toBeNull();
    expect(trigger).toHaveFocus();
  });

  it("jumps to what is typed and leaves with Tab", async () => {
    render(
      <DropdownMenu
        defaultOpen
        label="Save"
        trigger={<Button>More</Button>}
        items={[{ label: "Copy" }, { label: "Delete" }, { label: "Download" }]}
      />,
    );

    await userEvent.keyboard("do");
    expect(screen.getByRole("menuitem", { name: "Download" })).toHaveFocus();
    await userEvent.tab();
    expect(screen.queryByRole("menu")).toBeNull();
  });

  it("reaches what is off, and does not do it", async () => {
    const onSelect = vi.fn();
    render(
      <DropdownMenu
        defaultOpen
        label="Save"
        trigger={<Button>More</Button>}
        items={[{ label: "Copy", disabled: true, onSelect }]}
      />,
    );

    const item = screen.getByRole("menuitem", { name: "Copy" });
    expect(item).toHaveFocus();
    await userEvent.click(item);

    expect(onSelect).not.toHaveBeenCalled();
    expect(screen.getByRole("menu")).toBeVisible();
  });

  it("says which choices are on", () => {
    render(
      <DropdownMenu
        defaultOpen
        label="View"
        trigger={<Button>View</Button>}
        items={[
          { label: "Grid", checked: true },
          { label: "List", checked: false },
        ]}
      />,
    );

    expect(
      screen.getByRole("menuitemcheckbox", { name: "Grid" }),
    ).toBeChecked();
    expect(
      screen.getByRole("menuitemcheckbox", { name: "List" }),
    ).not.toBeChecked();
  });

  it("names a group by its heading, with one choice at a time", () => {
    render(
      <DropdownMenu
        defaultOpen
        label="Tape"
        trigger={<Button>More</Button>}
        items={[
          { label: "Details" },
          { type: "separator" },
          { type: "heading", label: "Move to", single: true },
          { label: "Backlog", checked: true },
          { type: "separator" },
          { label: "Remove" },
        ]}
      />,
    );

    const group = screen.getByRole("group", { name: "Move to" });
    expect(
      within(group).getByRole("menuitemradio", { name: "Backlog" }),
    ).toBeChecked();
    expect(within(group).queryByRole("menuitem")).toBeNull();
    expect(screen.getAllByRole("separator")).toHaveLength(2);
  });

  it("shares its button with a tooltip, on either side", async () => {
    const items = [{ label: "Copy" }];
    render(
      <>
        <DropdownMenu
          label="One"
          items={items}
          trigger={
            <Tooltip content="Tip one">
              <Button>First</Button>
            </Tooltip>
          }
        />
        <Tooltip content="Tip two">
          <DropdownMenu
            label="Two"
            items={items}
            trigger={<Button>Second</Button>}
          />
        </Tooltip>
      </>,
    );

    for (const [name, tip, menu] of [
      ["First", "Tip one", "One"],
      ["Second", "Tip two", "Two"],
    ] as const) {
      const button = screen.getByRole("button", { name });
      expect(button).toHaveAccessibleDescription(tip);
      await userEvent.click(button);
      expect(screen.getByRole("menu", { name: menu })).toBeVisible();
      await userEvent.keyboard("{Escape}");
      expect(button).toHaveFocus();
    }
  });
});
