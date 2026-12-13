"use client";

import { useEffect, useId, useRef } from "react";

import {
  ArrowDownIcon,
  ArrowUpIcon,
  Button,
  Checkbox,
  ChevronsUpDownIcon,
  Skeleton,
} from "@/components/atoms";
import { Pagination } from "@/components/molecules";
import { cx } from "@/tools";

import { useDataTable } from "./DataTable.hook";
import type { DataTableProps } from "./DataTable.types";
import { DataRow } from "./subcomponents";

const WAITING = [72, 54, 64, 48, 60];
const ARROWS = {
  ascending: <ArrowUpIcon />,
  descending: <ArrowDownIcon />,
  none: <ChevronsUpDownIcon />,
};
const nameSelection = (name: string) => `Select ${name}`;

/** Many things with the same facts, to compare, sort and choose. */
export function DataTable<TRow>({
  caption,
  hideCaption = false,
  columns,
  rows,
  rowId,
  sort,
  defaultSort,
  onSortChange,
  sorted,
  selectable = false,
  selected,
  defaultSelected,
  onSelectedChange,
  actions,
  pageSize,
  maxHeight,
  size = "md",
  empty = "Nothing here yet",
  loading = false,
  labels = {},
  className,
  ...props
}: DataTableProps<TRow>) {
  const {
    selectAll = "Select every row here",
    selectRow = nameSelection,
    selected: selectedLabel = (count: number) => `${count} selected`,
    selectEvery = (total: number) => `Select all ${total}`,
    count = (total: number) =>
      `${total.toLocaleString("en")} ${total === 1 ? "row" : "rows"}`,
    range = (first: number, last: number, total: number) =>
      `${first} to ${last} of ${total}`,
    loading: loadingLabel = "Loading",
    pagination: pagesLabel = `${caption}, pages`,
  } = labels;
  const captionId = useId();
  const table = useDataTable({
    columns,
    rows,
    rowId,
    sort,
    defaultSort,
    onSortChange,
    sorted,
    selected,
    defaultSelected,
    onSelectedChange,
    pageSize,
  });
  const isEmpty = !loading && rows.length === 0;
  const headRef = useRef<HTMLInputElement>(null);
  const wasHere = useRef(false);
  const hasActions = table.chosenCount > 0;
  useEffect(() => {
    if (hasActions || !wasHere.current) return;
    wasHere.current = false;
    if (document.activeElement === document.body) headRef.current?.focus();
  }, [hasActions]);

  return (
    <div data-size={size} className={cx("frog-table", className)} {...props}>
      <div
        role="region"
        aria-labelledby={captionId}
        tabIndex={0}
        className="frog-table__scroll"
        style={{ maxHeight }}
      >
        <table aria-busy={loading || undefined} className="frog-table__grid">
          <caption
            id={captionId}
            className={hideCaption ? "frog-sr-only" : "frog-table__caption"}
          >
            {caption}
          </caption>
          <thead>
            <tr>
              {selectable && (
                <td className="frog-table__head frog-table__check">
                  <Checkbox
                    ref={headRef}
                    aria-label={selectAll}
                    checked={table.hasAll}
                    indeterminate={table.hasSome}
                    disabled={loading || isEmpty}
                    onCheckedChange={table.chooseAll}
                  />
                </td>
              )}
              {columns.map(({ id, label, sortable, align, width }, index) => {
                const direction =
                  table.sort?.id === id ? table.sort.direction : undefined;
                return (
                  <th
                    key={id}
                    scope="col"
                    aria-sort={direction}
                    data-align={align}
                    data-lead={index === 0 || undefined}
                    className="frog-table__head"
                    style={{ width }}
                  >
                    {sortable ? (
                      <button
                        type="button"
                        className="frog-table__sort"
                        onClick={() => table.sortBy(id)}
                      >
                        {label}
                        {ARROWS[direction ?? "none"]}
                      </button>
                    ) : (
                      label
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {loading
              ? WAITING.map((width, line) => (
                  <tr key={width} className="frog-table__row">
                    {selectable && <td className="frog-table__check" />}
                    {columns.map(({ id, align }, index) => (
                      <td
                        key={id}
                        data-align={align}
                        className="frog-table__cell"
                      >
                        <Skeleton
                          width={`${WAITING[(line + index) % WAITING.length]}%`}
                        />
                      </td>
                    ))}
                  </tr>
                ))
              : table.shown.map((row) => {
                  const id = rowId(row);
                  return (
                    <DataRow
                      key={id}
                      row={row}
                      id={id}
                      columns={columns}
                      selectable={selectable}
                      isChosen={table.chosen.has(id)}
                      selectLabel={selectRow}
                      onChoose={table.choose}
                    />
                  );
                })}
            {isEmpty && (
              <tr>
                <td
                  colSpan={columns.length + Number(selectable)}
                  className="frog-table__empty"
                >
                  {empty}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <span role="status" className="frog-sr-only">
        {loading && loadingLabel}
      </span>
      {(table.pages > 1 || (selectable && rows.length > 0)) && (
        <div className="frog-table__foot">
          <div
            className="frog-table__chosen"
            onFocus={() => {
              wasHere.current = true;
            }}
            onBlur={(event) => {
              wasHere.current = event.relatedTarget === null;
            }}
          >
            <span role="status">
              {table.chosenCount > 0
                ? selectedLabel(table.chosenCount)
                : table.pages > 1
                  ? range(...table.range, rows.length)
                  : count(rows.length)}
            </span>
            {table.canChooseEvery && (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  table.chooseEvery();
                  headRef.current?.focus();
                }}
              >
                {selectEvery(rows.length)}
              </Button>
            )}
            {table.chosenCount > 0 && actions}
          </div>
          {table.pages > 1 && (
            <Pagination
              label={pagesLabel}
              count={table.pages}
              page={table.page}
              onPageChange={table.setPage}
            />
          )}
        </div>
      )}
    </div>
  );
}
