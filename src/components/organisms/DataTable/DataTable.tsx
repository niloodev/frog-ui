"use client";

import { Fragment, useEffect, useId, useMemo, useRef } from "react";

import {
  ArrowDownIcon,
  ArrowUpIcon,
  Button,
  Checkbox,
  ChevronsUpDownIcon,
  Skeleton,
} from "@/components/atoms";
import { Pagination } from "@/components/molecules";
import { useVirtualRows } from "@/hooks";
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

/**
 * Many things with the same facts, to compare, sort and choose.
 *
 * @example
 * ```tsx
 * const columns: DataColumn<Frog>[] = [ // outside the render, or in useMemo
 *   { id: "name", label: "Name", value: (frog) => frog.name, sortable: true },
 *   { id: "grams", label: "Grams", value: (frog) => frog.grams, align: "end" },
 * ];
 * <DataTable caption="Frogs" columns={columns} rows={frogs} rowId={(frog) => frog.id} pageSize={20} selectable />
 * <DataTable caption="Frogs" columns={columns} rows={frogs} rowId={(frog) => frog.id} onRowOpen={openFrog} />
 * ```
 */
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
  onRowOpen,
  rowHref,
  rowTone,
  rowColor,
  pageSize,
  maxHeight,
  virtual = false,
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
    selected: selectedLabel = (count: number) =>
      `${count.toLocaleString("en")} selected`,
    clear = "Clear",
    selectEvery = (total: number) => `Select all ${total.toLocaleString("en")}`,
    count = (total: number) =>
      `${total.toLocaleString("en")} ${total === 1 ? "row" : "rows"}`,
    range = (first: number, last: number, total: number) =>
      `${first.toLocaleString("en")} to ${last.toLocaleString("en")} of ${total.toLocaleString("en")}`,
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
    onRowOpen,
    pageSize,
  });
  const isEmpty = !loading && rows.length === 0;
  const scrollRef = useRef<HTMLDivElement>(null);
  const isVirtual = virtual && !loading;
  const { lines, gapAfter, sight, focusProps } = useVirtualRows({
    count: table.shown.length,
    scrollRef,
    enabled: isVirtual,
    measureKey: size,
  });
  const span = columns.length + Number(selectable);
  const floors = useMemo(() => {
    const widths = columns.map(
      ({ width, align }, index) =>
        width ??
        (index === 0
          ? "clamp(8rem, 40cqi, 12rem)"
          : align === "end"
            ? "7rem"
            : "9rem"),
    );
    const total = `calc(${[...widths, selectable ? "3rem" : "0px"].join(" + ")})`;
    return { widths, total };
  }, [columns, selectable]);
  useEffect(() => {
    if (isVirtual && scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [isVirtual, table.sort?.id, table.sort?.direction]);
  const headRef = useRef<HTMLInputElement>(null);
  const wasHere = useRef(false);
  const hasActions = table.chosenCount > 0;
  useEffect(() => {
    if (hasActions || !wasHere.current) return;
    wasHere.current = false;
    if (document.activeElement === document.body) headRef.current?.focus();
  }, [hasActions]);

  return (
    <div
      data-size={size}
      data-selectable={selectable || undefined}
      data-virtual={isVirtual || undefined}
      className={cx("frog-table", className)}
      {...props}
    >
      {!hideCaption && (
        <div id={captionId} aria-hidden="true" className="frog-table__caption">
          {caption}
        </div>
      )}
      <div
        ref={scrollRef}
        role="region"
        aria-labelledby={hideCaption ? undefined : captionId}
        aria-label={hideCaption ? caption : undefined}
        tabIndex={0}
        className="frog-table__scroll"
        style={{ maxHeight: maxHeight ?? (isVirtual ? "32rem" : undefined) }}
      >
        <table
          aria-busy={loading || undefined}
          aria-rowcount={isVirtual ? table.shown.length + 1 : undefined}
          className="frog-table__grid"
          style={isVirtual ? { minWidth: floors.total } : undefined}
        >
          {isVirtual && (
            <colgroup>
              {selectable && <col style={{ width: "3rem" }} />}
              {floors.widths.map((width, index) => (
                <col
                  key={columns[index]!.id}
                  style={index === 0 ? undefined : { width }}
                />
              ))}
            </colgroup>
          )}
          <caption className="frog-sr-only">{caption}</caption>
          <thead>
            <tr aria-rowindex={isVirtual ? 1 : undefined}>
              {selectable && (
                <td className="frog-table__head frog-table__check">
                  <Checkbox
                    ref={headRef}
                    aria-label={
                      isVirtual && !pageSize && !labels.selectAll
                        ? selectEvery(rows.length)
                        : selectAll
                    }
                    checked={table.hasAll}
                    indeterminate={table.hasSome}
                    disabled={loading || isEmpty}
                    onCheckedChange={table.chooseAll}
                  />
                </td>
              )}
              {columns.map(
                ({ id, label, sortable, align, width, overflow }, index) => {
                  const direction =
                    table.sort?.id === id ? table.sort.direction : undefined;
                  return (
                    <th
                      key={id}
                      scope="col"
                      aria-sort={direction}
                      data-align={align}
                      data-lead={index === 0 || undefined}
                      data-overflow={overflow}
                      className="frog-table__head"
                      style={
                        overflow && !isVirtual
                          ? {
                              width:
                                overflow === "truncate" ? "100%" : undefined,
                              minWidth: width ?? "8rem",
                            }
                          : { width }
                      }
                    >
                      {sortable ? (
                        <button
                          type="button"
                          className="frog-table__sort"
                          onClick={() => table.sortBy(id)}
                        >
                          <span className="frog-table__sort-label">
                            {label}
                          </span>
                          {ARROWS[direction ?? "none"]}
                        </button>
                      ) : (
                        label
                      )}
                    </th>
                  );
                },
              )}
            </tr>
          </thead>
          <tbody {...focusProps}>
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
              : lines.map(({ index, gapBefore }) => {
                  const row = table.shown[index]!;
                  const id = rowId(row);
                  return (
                    <Fragment key={id}>
                      {gapBefore > 0 && (
                        <tr aria-hidden="true" className="frog-table__gap">
                          <td colSpan={span} style={{ height: gapBefore }} />
                        </tr>
                      )}
                      <DataRow
                        row={row}
                        id={id}
                        index={isVirtual ? index : -1}
                        columns={columns}
                        selectable={selectable}
                        isChosen={table.chosen.has(id)}
                        selectLabel={selectRow}
                        onChoose={table.choose}
                        onOpen={table.open}
                        href={rowHref?.(row)}
                        isVirtual={isVirtual}
                        marked={Boolean(rowTone || rowColor)}
                        tone={rowTone?.(row)}
                        color={rowColor?.(row)}
                      />
                    </Fragment>
                  );
                })}
            {gapAfter > 0 && (
              <tr aria-hidden="true" className="frog-table__gap">
                <td colSpan={span} style={{ height: gapAfter }} />
              </tr>
            )}
            {isEmpty && (
              <tr>
                <td colSpan={span} className="frog-table__empty">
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
      {(table.pages > 1 || ((selectable || isVirtual) && rows.length > 0)) && (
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
              {table.chosenCount > 0 && selectedLabel(table.chosenCount)}
            </span>
            {table.chosenCount === 0 && (
              <span>
                {table.pages > 1
                  ? range(...table.range, rows.length)
                  : isVirtual && rows.length > 0
                    ? range(sight[0] + 1, sight[1] + 1, rows.length)
                    : count(rows.length)}
              </span>
            )}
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
            {table.chosenCount > 0 && (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  table.clearAll();
                  headRef.current?.focus();
                }}
              >
                {clear}
              </Button>
            )}
            {table.chosenCount > 0 && actions}
          </div>
          {table.pages > 1 && (
            <Pagination
              label={pagesLabel}
              previousLabel={labels.previousPage}
              nextLabel={labels.nextPage}
              pageLabel={labels.page}
              placeLabel={labels.pagePlace}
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
