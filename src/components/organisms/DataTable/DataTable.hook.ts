"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { useControllableState } from "@/hooks";

import type { DataSort, DataTableProps } from "./DataTable.types";
import { nextSort, sortRows } from "./DataTable.utils";

export function useDataTable<TRow>({
  columns,
  rows,
  rowId,
  sort: sortValue,
  defaultSort = null,
  onSortChange,
  sorted = false,
  selected: selectedValue,
  defaultSelected = [],
  onSelectedChange,
  onRowOpen,
  pageSize = Infinity,
}: Pick<
  DataTableProps<TRow>,
  | "columns"
  | "rows"
  | "rowId"
  | "sort"
  | "defaultSort"
  | "onSortChange"
  | "sorted"
  | "onRowOpen"
  | "selected"
  | "defaultSelected"
  | "onSelectedChange"
  | "pageSize"
>) {
  const [sort, setSort] = useControllableState<DataSort | null>({
    value: sortValue,
    defaultValue: defaultSort,
    onChange: onSortChange,
  });
  const [selected, setSelected] = useControllableState<readonly string[]>({
    value: selectedValue,
    defaultValue: defaultSelected,
    onChange: (next) => onSelectedChange?.([...next]),
  });
  const [askedPage, setPage] = useState(1);

  const ordered = useMemo(
    () => (sorted ? rows : sortRows(rows, columns, sort)),
    [rows, columns, sort, sorted],
  );
  const pages = Math.max(1, Math.ceil(rows.length / pageSize));
  const page = Math.min(askedPage, pages);
  const shown = useMemo(
    () =>
      pageSize === Infinity
        ? ordered
        : ordered.slice((page - 1) * pageSize, page * pageSize),
    [ordered, page, pageSize],
  );

  const chosen = useMemo(() => new Set(selected), [selected]);
  const chosenCount = useMemo(
    () => ordered.filter((row) => chosen.has(rowId(row))).length,
    [ordered, chosen, rowId],
  );
  const chosenHere = useMemo(
    () =>
      shown === ordered
        ? chosenCount
        : shown.filter((row) => chosen.has(rowId(row))).length,
    [shown, ordered, chosen, chosenCount, rowId],
  );

  const latest = useRef<(id: string, isOn: boolean) => void>(undefined);
  useEffect(() => {
    latest.current = (id, isOn) =>
      setSelected(
        isOn ? [...selected, id] : selected.filter((other) => other !== id),
      );
  });
  /** Always the same function, so choosing one row does not draw the others again. */
  const choose = useCallback(
    (id: string, isOn: boolean) => latest.current?.(id, isOn),
    [],
  );

  const first = pageSize === Infinity ? 1 : (page - 1) * pageSize + 1;

  const latestOpen = useRef(onRowOpen);
  useEffect(() => {
    latestOpen.current = onRowOpen;
  });
  const [open] = useState(() => (row: TRow) => latestOpen.current?.(row));

  return {
    open: onRowOpen ? open : undefined,
    sort,
    range: [first, first + shown.length - 1] as const,
    sortBy: (id: string) => {
      setSort(nextSort(sort, id));
      setPage(1);
    },
    shown,
    page,
    pages,
    setPage,
    chosen,
    chosenCount,
    choose,
    hasAll: shown.length > 0 && chosenHere === shown.length,
    hasSome: chosenHere > 0 && chosenHere < shown.length,
    canChooseEvery:
      pageSize !== Infinity &&
      shown.length > 0 &&
      chosenHere === shown.length &&
      chosenCount < ordered.length,
    chooseEvery: () => setSelected(ordered.map(rowId)),
    clearAll: () => setSelected([]),
    chooseAll: (isOn: boolean) => {
      const here = new Set(shown.map(rowId));
      const others = selected.filter((id) => !here.has(id));
      setSelected(isOn ? [...others, ...here] : others);
    },
  };
}
