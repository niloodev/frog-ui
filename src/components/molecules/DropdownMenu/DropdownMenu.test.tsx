import {
  createEvent,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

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

beforeEach(() => {
  vi.spyOn(document.documentElement, "clientWidth", "get").mockReturnValue(
    1280,
  );
});
afterEach(() => void vi.restoreAllMocks());

describe("a menu beside another", () => {
  const show = () => {
    const onSelect = vi.fn();
    const onOff = vi.fn();
    render(
      <DropdownMenu
        label="Tape"
        trigger={<Button>More</Button>}
        items={[
          { label: "Details" },
          {
            type: "submenu",
            label: "Sort by",
            items: [
              { type: "heading", label: "Order", single: true },
              { label: "Name", checked: true, onSelect },
              { label: "Date", checked: false, onSelect },
            ],
          },
          {
            type: "submenu",
            label: "Share",
            disabled: true,
            items: [{ label: "Link", onSelect: onOff }],
          },
          { label: "Delete" },
        ]}
      />,
    );
    return { onSelect, trigger: screen.getByRole("button", { name: "More" }) };
  };

  it("opens with the right arrow, goes back with the left one or Escape", async () => {
    const { trigger } = show();
    trigger.focus();
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    const branch = screen.getByRole("menuitem", { name: "Sort by" });
    expect(branch).toHaveFocus();
    expect(branch).toHaveAttribute("aria-haspopup", "menu");
    expect(branch).toHaveAttribute("aria-expanded", "false");

    for (const back of ["{ArrowLeft}", "{Escape}"]) {
      await userEvent.keyboard("{ArrowRight}");
      expect(branch).toHaveAttribute("aria-expanded", "true");
      expect(screen.getByRole("menu", { name: "Sort by" })).toBeVisible();
      expect(screen.getByRole("menuitemradio", { name: "Name" })).toHaveFocus();

      await userEvent.keyboard(back);
      expect(screen.queryByRole("menu", { name: "Sort by" })).toBeNull();
      expect(branch).toHaveFocus();
    }
    expect(screen.getByRole("menu", { name: "Tape" })).toBeVisible();
  });

  it("walks only its own items, and closes everything once one is chosen", async () => {
    const { onSelect, trigger } = show();
    trigger.focus();
    await userEvent.keyboard("{ArrowDown}{ArrowDown}{Enter}{ArrowUp}");
    expect(screen.getByRole("menuitemradio", { name: "Date" })).toHaveFocus();

    await userEvent.keyboard("{Enter}");

    expect(onSelect).toHaveBeenCalledOnce();
    expect(screen.queryByRole("menu")).toBeNull();
    expect(trigger).toHaveFocus();
  });

  it("opens under a resting pointer, without taking the focus", async () => {
    const { trigger } = show();
    await userEvent.click(trigger);
    const branch = screen.getByRole("menuitem", { name: "Sort by" });

    await userEvent.hover(branch);
    expect(await screen.findByRole("menu", { name: "Sort by" })).toBeVisible();
    expect(branch).toHaveFocus();

    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("menuitemradio", { name: "Name" })).toHaveFocus();
  });

  it("forgives the pointer that crosses another item on its way", async () => {
    const { trigger } = show();
    await userEvent.click(trigger);
    await userEvent.hover(screen.getByRole("menuitem", { name: "Sort by" }));
    const beside = await screen.findByRole("menu", { name: "Sort by" });

    await userEvent.hover(screen.getByRole("menuitem", { name: "Delete" }));
    await userEvent.hover(screen.getByRole("menuitemradio", { name: "Date" }));
    await new Promise((done) => setTimeout(done, 300));
    expect(beside).toBeVisible();

    await userEvent.hover(screen.getByRole("menuitem", { name: "Delete" }));
    await waitFor(() =>
      expect(screen.queryByRole("menu", { name: "Sort by" })).toBeNull(),
    );
    expect(screen.getByRole("menuitem", { name: "Delete" })).toHaveFocus();
  });

  it("stays closed while it is off", async () => {
    const { trigger } = show();
    await userEvent.click(trigger);

    await userEvent.click(screen.getByRole("menuitem", { name: "Share" }));

    expect(screen.queryByRole("menu", { name: "Share" })).toBeNull();
    expect(screen.getByRole("menu", { name: "Tape" })).toBeVisible();
  });
});

it("closes the menu beside with a second tap on its item", async () => {
  render(
    <DropdownMenu
      label="Tape"
      trigger={<Button>More</Button>}
      items={[
        { type: "submenu", label: "Sort by", items: [{ label: "Name" }] },
      ]}
    />,
  );
  await userEvent.click(screen.getByRole("button", { name: "More" }));
  const branch = screen.getByRole("menuitem", { name: "Sort by" });
  const tap = () =>
    fireEvent(
      branch,
      Object.assign(createEvent.click(branch), { pointerType: "touch" }),
    );

  tap();
  expect(screen.getByRole("menu", { name: "Sort by" })).toBeVisible();

  tap();
  expect(screen.queryByRole("menu", { name: "Sort by" })).toBeNull();
  expect(screen.getByRole("menu", { name: "Tape" })).toBeVisible();
});
