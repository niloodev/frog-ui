import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";

import { DataTable } from "./DataTable";
import type { DataColumn, DataTableProps } from "./DataTable.types";
import { nextSort, sortRows } from "./DataTable.utils";

interface Frog {
  id: string;
  name: string;
  weight: number | null;
}

const frogs: Frog[] = [
  { id: "a", name: "Otto", weight: 40 },
  { id: "b", name: "Bea", weight: null },
  { id: "c", name: "Ínes", weight: 9 },
];
const drawn = vi.fn();
const columns: DataColumn<Frog>[] = [
  {
    id: "name",
    label: "Name",
    sortable: true,
    value: ({ name }) => name,
    render: ({ name }) => {
      drawn(name);
      return name;
    },
  },
  {
    id: "weight",
    label: "Grams",
    sortable: true,
    value: ({ weight }) => weight,
  },
];
const show = (props: Partial<DataTableProps<Frog>> = {}) =>
  render(
    <DataTable
      caption="Frogs"
      columns={columns}
      rows={frogs}
      rowId={({ id }) => id}
      {...props}
    />,
  );
const names = () =>
  screen.queryAllByRole("rowheader").map((cell) => cell.textContent);

describe("DataTable", () => {
  it("sorts up, then down, then back to the first order", async () => {
    const onSortChange = vi.fn();
    show({ onSortChange });
    const grams = screen.getByRole("button", { name: "Grams" });
    const head = screen.getByRole("columnheader", { name: "Grams" });

    await userEvent.click(grams);
    expect(names()).toEqual(["Ínes", "Otto", "Bea"]);
    expect(head).toHaveAttribute("aria-sort", "ascending");

    await userEvent.click(grams);
    expect(names()).toEqual(["Otto", "Ínes", "Bea"]);
    expect(onSortChange).toHaveBeenLastCalledWith({
      id: "weight",
      direction: "descending",
    });

    await userEvent.click(grams);
    expect(names()).toEqual(["Otto", "Bea", "Ínes"]);
    expect(head).not.toHaveAttribute("aria-sort");
  });

  it("leaves the order alone when the rows already come sorted", () => {
    show({ sorted: true, sort: { id: "name", direction: "ascending" } });

    expect(names()).toEqual(["Otto", "Bea", "Ínes"]);
  });

  it("chooses one, draws only that row again, and chooses the rest", async () => {
    const onSelectedChange = vi.fn();
    show({ selectable: true, onSelectedChange, actions: <button>Go</button> });
    const all = screen.getByRole("checkbox", { name: "Select every row here" });
    expect(screen.queryByRole("button", { name: "Go" })).toBeNull();
    drawn.mockClear();

    await userEvent.click(screen.getByRole("checkbox", { name: "Select Bea" }));
    expect(drawn.mock.calls).toEqual([["Bea"]]);
    expect(onSelectedChange).toHaveBeenLastCalledWith(["b"]);
    expect(all).toBePartiallyChecked();
    expect(screen.getByRole("button", { name: "Go" })).toBeVisible();

    await userEvent.click(all);
    expect(onSelectedChange).toHaveBeenLastCalledWith(["a", "b", "c"]);
    await userEvent.click(all);
    expect(onSelectedChange).toHaveBeenLastCalledWith([]);
  });

  it("says which rows are in sight, or how many there are", () => {
    const { rerender } = show({ pageSize: 2 });
    expect(screen.getByText("1 to 2 of 3")).toBeVisible();

    rerender(
      <DataTable
        selectable
        caption="Frogs"
        columns={columns}
        rows={frogs}
        rowId={({ id }: Frog) => id}
      />,
    );
    expect(screen.getByText("3 rows")).toBeVisible();
  });

  it("offers the rows of the other pages once this page is chosen", async () => {
    const onSelectedChange = vi.fn();
    show({ pageSize: 2, selectable: true, onSelectedChange });

    await userEvent.click(
      screen.getByRole("checkbox", { name: "Select every row here" }),
    );
    await userEvent.click(screen.getByRole("button", { name: "Select all 3" }));

    expect(screen.getByText("3 selected")).toBeVisible();
    expect(screen.queryByRole("button", { name: "Select all 3" })).toBeNull();
    onSelectedChange.mockClear();
    await userEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(screen.getByText("1 to 2 of 3")).toBeVisible();
    expect(onSelectedChange).toHaveBeenCalledExactlyOnceWith([]);
    expect(
      screen.getByRole("checkbox", { name: "Select every row here" }),
    ).toHaveFocus();
  });

  it("gives the focus back when the action clears the choice", async () => {
    function Remove() {
      const [chosen, setChosen] = useState<string[]>(["a"]);
      return (
        <DataTable
          selectable
          caption="Frogs"
          columns={columns}
          rows={frogs}
          rowId={({ id }: Frog) => id}
          selected={chosen}
          onSelectedChange={setChosen}
          actions={<button onClick={() => setChosen([])}>Let go</button>}
        />
      );
    }
    render(<Remove />);

    await userEvent.click(screen.getByRole("button", { name: "Let go" }));

    expect(
      screen.getByRole("checkbox", { name: "Select every row here" }),
    ).toHaveFocus();
  });

  it("counts only the chosen rows that are still there", () => {
    show({ selectable: true, selected: ["a", "gone"] });

    expect(screen.getByText("1 selected")).toBeVisible();
  });

  it("splits into pages, and sorts all of them", async () => {
    show({ pageSize: 2, selectable: true, defaultSelected: ["c"] });
    expect(names()).toEqual(["Otto", "Bea"]);
    expect(screen.getByText("1 selected")).toBeVisible();

    await userEvent.click(screen.getByRole("button", { name: "Next page" }));
    expect(names()).toEqual(["Ínes"]);
    expect(screen.getByText("1 selected")).toBeVisible();

    await userEvent.click(screen.getByRole("button", { name: "Name" }));
    expect(names()).toEqual(["Bea", "Ínes"]);
  });

  it("names its page buttons in other languages", async () => {
    show({
      pageSize: 2,
      labels: {
        previousPage: "Página anterior",
        nextPage: "Próxima página",
        page: (page) => `Página ${page}`,
        pagePlace: (page, count) => `Página ${page} de ${count}`,
      },
    });
    expect(
      screen.getByRole("button", { name: "Página anterior" }),
    ).toBeVisible();

    await userEvent.click(
      screen.getByRole("button", { name: "Próxima página" }),
    );

    expect(screen.getByRole("button", { name: "Página 2" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByText("Página 2 de 2")).toBeInTheDocument();
  });

  it("says when it is empty and when it waits", () => {
    const { rerender } = show({ rows: [], empty: "No frogs" });
    expect(screen.getByText("No frogs")).toBeVisible();

    rerender(
      <DataTable
        loading
        caption="Frogs"
        columns={columns}
        rows={[]}
        rowId={({ id }: Frog) => id}
      />,
    );
    const table = screen.getByRole("table", { name: "Frogs" });
    expect(table).toHaveAttribute("aria-busy", "true");
    expect(within(table).getAllByRole("row")).toHaveLength(6);
    expect(screen.getByText("Loading")).toBeInTheDocument();
  });
});

describe("a DataTable that opens rows", () => {
  const withButton: DataColumn<Frog>[] = [
    ...columns,
    {
      id: "feed",
      label: "Feed",
      render: ({ name }) => <button type="button">Feed {name}</button>,
    },
  ];

  it("opens from a press anywhere on the row, but not on its controls", async () => {
    const onRowOpen = vi.fn();
    show({ onRowOpen, selectable: true, columns: withButton });
    const otto = screen.getByRole("row", { name: /Otto/ });

    await userEvent.click(within(otto).getByRole("cell", { name: "40" }));
    expect(onRowOpen).toHaveBeenCalledExactlyOnceWith(frogs[0]);

    await userEvent.click(within(otto).getByRole("checkbox"));
    await userEvent.click(within(otto).getByRole("button", { name: /Feed/ }));
    expect(onRowOpen).toHaveBeenCalledOnce();
    expect(within(otto).getByRole("checkbox")).toBeChecked();
  });

  it("is one stop for Tab per row, the name, and opens with the keyboard", async () => {
    const onRowOpen = vi.fn();
    show({ onRowOpen, selectable: true });
    screen.getByRole("checkbox", { name: "Select Otto" }).focus();

    await userEvent.tab();
    expect(screen.getByRole("button", { name: "Otto" })).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    expect(onRowOpen).toHaveBeenCalledExactlyOnceWith(frogs[0]);

    await userEvent.tab();
    expect(screen.getByRole("checkbox", { name: "Select Bea" })).toHaveFocus();
  });

  it("is a link with rowHref, and lights a dot of the color asked", async () => {
    show({
      rowHref: ({ id }) => `/frogs/${id}`,
      rowTone: ({ weight }) => (weight ? "success" : undefined),
      rowColor: ({ id }) => (id === "c" ? "#ff00aa" : undefined),
    });

    expect(screen.getByRole("link", { name: "Otto" })).toHaveAttribute(
      "href",
      "/frogs/a",
    );
    const dot = (name: string) =>
      screen
        .getByRole("rowheader", { name })
        .querySelector<HTMLElement>(".frog-table__mark");
    expect(dot("Otto")).toHaveClass("frog-tone-success");
    expect(dot("Bea")).toHaveAttribute("data-off");
    expect(dot("Bea")).not.toHaveClass("frog-tone-accent");
    expect(dot("Ínes")!.style.getPropertyValue("--frog-tone")).toBe("#ff00aa");
    expect(dot("Ínes")).toHaveClass("frog-tone-success");
  });

  it("hands a press to the link with its keys, and opens a new tab with the middle button", () => {
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    const onClick = vi.fn();
    render(
      <div onClick={onClick}>
        <DataTable
          caption="Frogs"
          columns={columns}
          rows={frogs}
          rowId={({ id }) => id}
          rowHref={({ id }) => `/frogs/${id}`}
        />
      </div>,
    );
    const link = screen.getByRole("link", { name: "Otto" });
    const pressed = vi.fn((event: MouseEvent) => event.preventDefault());
    link.addEventListener("click", pressed);
    const cell = screen.getByRole("cell", { name: "40" });

    fireEvent.click(cell, { ctrlKey: true });
    expect(pressed).toHaveBeenCalledOnce();
    expect(pressed.mock.calls[0]![0].ctrlKey).toBe(true);
    expect(onClick).toHaveBeenCalledOnce();

    fireEvent(cell, new MouseEvent("auxclick", { bubbles: true, button: 1 }));
    expect(open).toHaveBeenCalledWith(
      expect.stringMatching(/\/frogs\/a$/),
      "_blank",
      "noopener",
    );
    fireEvent(cell, new MouseEvent("auxclick", { bubbles: true, button: 2 }));
    expect(open).toHaveBeenCalledOnce();
  });

  it("does not open while text is being selected", () => {
    const onRowOpen = vi.fn();
    show({ onRowOpen });
    const cell = screen.getByRole("cell", { name: "40" });

    document.getSelection()!.selectAllChildren(cell);
    fireEvent.click(cell);
    expect(onRowOpen).not.toHaveBeenCalled();

    document.getSelection()!.removeAllRanges();
    fireEvent.click(cell);
    expect(onRowOpen).toHaveBeenCalledOnce();
  });

  it("draws a row again only when it changes, even with a new opener each render", async () => {
    const Table = () => {
      const [chosen, setChosen] = useState<string[]>([]);
      return (
        <DataTable
          caption="Frogs"
          columns={columns}
          rows={frogs}
          rowId={({ id }) => id}
          selectable
          selected={chosen}
          onSelectedChange={setChosen}
          onRowOpen={(frog) => drawn(`open ${frog.name}`)}
        />
      );
    };
    render(<Table />);
    drawn.mockClear();

    await userEvent.click(screen.getByRole("checkbox", { name: "Select Bea" }));
    expect(drawn.mock.calls).toEqual([["Bea"]]);
  });

  it("lets a long column wrap or cut, keeping the whole text at hand", () => {
    show({
      columns: [
        { ...columns[0]!, overflow: "truncate" },
        { ...columns[1]!, overflow: "wrap", width: "5rem" },
      ],
    });

    expect(screen.getByRole("rowheader", { name: "Otto" })).toHaveAttribute(
      "title",
      "Otto",
    );
    const grams = screen.getByRole("columnheader", { name: "Grams" });
    expect(grams).toHaveAttribute("data-overflow", "wrap");
    expect(grams.style.minWidth).toBe("5rem");
  });
});

describe("a virtual DataTable", () => {
  it("draws only some rows and tells how many there are", () => {
    const many = Array.from({ length: 5_000 }, (_, index) => ({
      id: `${index}`,
      name: `Frog ${index}`,
      weight: index,
    }));
    render(
      <DataTable
        virtual
        caption="Frogs"
        columns={columns}
        rows={many}
        rowId={({ id }: Frog) => id}
      />,
    );
    const table = screen.getByRole("table", { name: "Frogs" });

    expect(table).toHaveAttribute("aria-rowcount", "5001");
    expect(screen.getAllByRole("rowheader").length).toBeLessThan(60);
    expect(screen.getAllByRole("rowheader")[0]!.closest("tr")).toHaveAttribute(
      "aria-rowindex",
      "2",
    );
    expect(screen.getByText(/^1 to \d+ of 5,000$/)).toBeInTheDocument();
    expect(
      screen.queryByRole("checkbox", { name: "Select all 5,000" }),
    ).toBeNull();
  });

  it("names the box of the head after every row, unless told otherwise", () => {
    const props = {
      virtual: true,
      selectable: true,
      caption: "Frogs",
      columns,
      rows: frogs,
      rowId: ({ id }: Frog) => id,
    };
    const { rerender } = render(<DataTable {...props} />);
    expect(
      screen.getByRole("checkbox", { name: "Select all 3" }),
    ).toBeInTheDocument();

    rerender(<DataTable {...props} pageSize={2} />);
    expect(
      screen.getByRole("checkbox", { name: "Select every row here" }),
    ).toBeInTheDocument();

    rerender(<DataTable {...props} labels={{ selectAll: "Todas" }} />);
    expect(screen.getByRole("checkbox", { name: "Todas" })).toBeInTheDocument();
  });

  it("goes back to the top only when the order really changes", () => {
    const props = {
      virtual: true,
      caption: "Frogs",
      columns,
      rows: frogs,
      rowId: ({ id }: Frog) => id,
      onSortChange: () => undefined,
    };
    const { rerender } = render(
      <DataTable {...props} sort={{ id: "name", direction: "ascending" }} />,
    );
    const box = screen.getByRole("region", { name: "Frogs" });
    box.scrollTop = 500;

    rerender(
      <DataTable {...props} sort={{ id: "name", direction: "ascending" }} />,
    );
    expect(box.scrollTop).toBe(500);

    rerender(
      <DataTable {...props} sort={{ id: "name", direction: "descending" }} />,
    );
    expect(box.scrollTop).toBe(0);
  });

  it("does not read the rows in sight aloud while scrolling", () => {
    render(
      <DataTable
        virtual
        caption="Frogs"
        columns={columns}
        rows={frogs}
        rowId={({ id }: Frog) => id}
      />,
    );

    expect(screen.queryByRole("status", { name: /of 3/ })).toBeNull();
    expect(
      screen.getAllByRole("status").map((status) => status.textContent),
    ).not.toContain(expect.stringMatching(/ of 3/));
  });
});

describe("sorting", () => {
  it("reads numbers in names, dates and booleans", () => {
    const sorted = (values: (string | boolean | Date)[]) =>
      sortRows(values, [{ id: "it", label: "It", value: (value) => value }], {
        id: "it",
        direction: "ascending",
      });

    expect(sorted(["Slot 10", "slot 2"])).toEqual(["slot 2", "Slot 10"]);
    expect(sorted([true, false])).toEqual([false, true]);
    const [old, recent] = [new Date(2020, 1), new Date(2026, 1)];
    expect(sorted([recent, old])).toEqual([old, recent]);
  });

  it("starts over on another column", () => {
    expect(nextSort({ id: "a", direction: "descending" }, "b")).toEqual({
      id: "b",
      direction: "ascending",
    });
  });
});
