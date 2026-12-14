"use client";

import { memo } from "react";

import { Checkbox } from "@/components/atoms";
import { cx, toneClass, toneStyle } from "@/tools";
import type { Tone } from "@/tools";

import type { DataColumn } from "../../DataTable.types";
import { openFromRow, writeValue } from "../../DataTable.utils";

interface DataRowProps<TRow> {
  row: TRow;
  id: string;
  /** Place among all the rows, counted from 0, or -1 when every row is drawn. */
  index: number;
  /** Every cell is cut, as in a virtual table. */
  isVirtual?: boolean;
  columns: readonly DataColumn<TRow>[];
  selectable: boolean;
  isChosen: boolean;
  selectLabel: (name: string) => string;
  onChoose: (id: string, isOn: boolean) => void;
  onOpen?: (row: TRow) => void;
  href?: string;
  tone?: Tone;
  color?: string;
  /** Some row has a dot, so this one keeps its room even without one. */
  marked?: boolean;
}

function Row<TRow>({
  row,
  id,
  index,
  isVirtual = false,
  columns,
  selectable,
  isChosen,
  selectLabel,
  onChoose,
  onOpen,
  href,
  tone,
  color,
  marked = false,
}: DataRowProps<TRow>) {
  const name = writeValue(columns[0]?.value?.(row)) || id;
  const opens = Boolean(onOpen || href);
  const lit = Boolean(tone || color);
  const mark = (lit || marked) && (
    <span
      aria-hidden="true"
      data-off={lit ? undefined : true}
      className={cx("frog-table__mark", lit && toneClass(tone ?? "accent"))}
      style={toneStyle(color)}
    />
  );

  return (
    <tr
      data-row-index={index < 0 ? undefined : index}
      aria-rowindex={index < 0 ? undefined : index + 2}
      aria-selected={selectable ? isChosen : undefined}
      data-opens={opens || undefined}
      className="frog-table__row"
      onClick={opens ? openFromRow : undefined}
      onAuxClick={href ? openFromRow : undefined}
    >
      {selectable && (
        <td className="frog-table__check">
          <Checkbox
            aria-label={selectLabel(name)}
            checked={isChosen}
            onCheckedChange={(isOn) => onChoose(id, isOn)}
          />
        </td>
      )}
      {columns.map((column, index) => {
        const Cell = index === 0 ? "th" : "td";
        const isCut = isVirtual || column.overflow === "truncate";
        const text =
          isCut || !column.render ? writeValue(column.value?.(row)) : "";
        const content = column.render?.(row) ?? text;
        return (
          <Cell
            key={column.id}
            scope={index === 0 ? "row" : undefined}
            data-align={column.align}
            data-overflow={column.overflow}
            title={isCut && text ? text : undefined}
            className="frog-table__cell"
          >
            {index > 0 ? (
              content
            ) : href ? (
              <a href={href} className="frog-table__open">
                {mark}
                <span className="frog-table__label">{content}</span>
              </a>
            ) : onOpen ? (
              <button
                type="button"
                className="frog-table__open"
                onClick={() => onOpen(row)}
              >
                {mark}
                <span className="frog-table__label">{content}</span>
              </button>
            ) : (
              <>
                {mark}
                {content}
              </>
            )}
          </Cell>
        );
      })}
    </tr>
  );
}

/** Only draws again when it changes, so a long table stays light. */
export const DataRow = memo(Row) as typeof Row;
