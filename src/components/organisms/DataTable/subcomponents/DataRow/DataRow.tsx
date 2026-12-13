"use client";

import { memo } from "react";

import { Checkbox } from "@/components/atoms";

import type { DataColumn } from "../../DataTable.types";
import { writeValue } from "../../DataTable.utils";

interface DataRowProps<TRow> {
  row: TRow;
  id: string;
  /** Place among all the rows, counted from 0, or -1 when every row is drawn. */
  index: number;
  columns: readonly DataColumn<TRow>[];
  selectable: boolean;
  isChosen: boolean;
  selectLabel: (name: string) => string;
  onChoose: (id: string, isOn: boolean) => void;
}

function Row<TRow>({
  row,
  id,
  index,
  columns,
  selectable,
  isChosen,
  selectLabel,
  onChoose,
}: DataRowProps<TRow>) {
  const name = writeValue(columns[0]?.value?.(row)) || id;

  return (
    <tr
      data-row-index={index < 0 ? undefined : index}
      aria-rowindex={index < 0 ? undefined : index + 2}
      aria-selected={selectable ? isChosen : undefined}
      className="frog-table__row"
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
        return (
          <Cell
            key={column.id}
            scope={index === 0 ? "row" : undefined}
            data-align={column.align}
            className="frog-table__cell"
          >
            {column.render?.(row) ?? writeValue(column.value?.(row))}
          </Cell>
        );
      })}
    </tr>
  );
}

/** Only draws again when it changes, so a long table stays light. */
export const DataRow = memo(Row) as typeof Row;
