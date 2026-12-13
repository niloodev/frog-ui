import { render, screen, within } from "@testing-library/react";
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
