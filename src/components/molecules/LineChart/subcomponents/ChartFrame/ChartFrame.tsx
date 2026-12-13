"use client";

import { useId, useState } from "react";
import type { ReactNode } from "react";

import { Button, ChartIcon, TableIcon } from "@/components/atoms";
import { cx } from "@/tools";

import type { ChartOwnProps, ChartSeries } from "../../LineChart.types";
import { seriesColor } from "../../LineChart.utils";

interface ChartFrameProps extends Omit<ChartOwnProps, "formatValue"> {
  categories: readonly string[];
  series: readonly ChartSeries[];
  write: (value: number) => string;
  children: ReactNode;
}

/** Title, legend and the same numbers as a table, around any drawing. */
export function ChartFrame({
  title,
  hideTitle = false,
  description,
  labels = {},
  categories,
  series,
  write,
  className,
  children,
  ...props
}: ChartFrameProps) {
  const {
    showTable = "Show as a table",
    showChart = "Show as a chart",
    category = "",
    empty = "Nothing to draw yet",
  } = labels;
  const id = useId();
  const [isTable, setIsTable] = useState(false);
  const isEmpty = !series.some(({ values }) =>
    values.some((value) => value !== null),
  );

  return (
    <figure
      aria-labelledby={id}
      className={cx("frog-chart", className)}
      {...props}
    >
      <figcaption className="frog-chart__head">
        <span className="frog-chart__titles">
          <span
            id={id}
            className={hideTitle ? "frog-sr-only" : "frog-chart__title"}
          >
            {title}
          </span>
          {description && (
            <span className="frog-chart__description">{description}</span>
          )}
        </span>
        {!isEmpty && (
          <Button
            size="sm"
            variant="ghost"
            icon={isTable ? <ChartIcon /> : <TableIcon />}
            className="frog-chart__switch"
            onClick={() => setIsTable(!isTable)}
          >
            <span className="frog-chart__switch-text">
              {isTable ? showChart : showTable}
            </span>
          </Button>
        )}
      </figcaption>
      {isEmpty ? (
        <div className="frog-chart__empty">{empty}</div>
      ) : (
        <>
          {series.length > 1 && !isTable && (
            <ul className="frog-chart__legend" aria-hidden="true">
              {series.map((one, index) => {
                const { className: tone, style } = seriesColor(
                  one,
                  index,
                  series.length,
                );
                return (
                  <li
                    key={one.label}
                    className={cx("frog-chart__key", tone)}
                    style={style}
                  >
                    {one.label}
                  </li>
                );
              })}
            </ul>
          )}
          {!isTable && children}
          <div
            className={isTable ? "frog-chart__scroll" : "frog-sr-only"}
            tabIndex={isTable ? 0 : undefined}
            role={isTable ? "region" : undefined}
            aria-labelledby={isTable ? id : undefined}
          >
            <table className="frog-chart__table">
              <caption className="frog-sr-only">{title}</caption>
              <thead>
                <tr>
                  {category ? <th scope="col">{category}</th> : <td />}
                  {series.map(({ label }) => (
                    <th key={label} scope="col">
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {categories.map((name, row) => (
                  <tr key={`${row} ${name}`}>
                    <th scope="row">{name}</th>
                    {series.map(({ label, values }) => {
                      const value = values[row];
                      return (
                        <td key={label}>
                          {value === null || value === undefined
                            ? "-"
                            : write(value)}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </figure>
  );
}
