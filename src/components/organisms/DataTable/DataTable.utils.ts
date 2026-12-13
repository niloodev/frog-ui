import type { DataColumn, DataSort } from "./DataTable.types";

const order = new Intl.Collator(undefined, {
  numeric: true,
  sensitivity: "base",
});

type Comparable = ReturnType<NonNullable<DataColumn<never>["value"]>>;

const isMissing = (value: Comparable) =>
  value === null ||
  value === undefined ||
  value === "" ||
  Number.isNaN(Number(value instanceof Date ? value : 0));

function compare(one: Comparable, two: Comparable) {
  if (typeof one === "string" && typeof two === "string") {
    return order.compare(one, two);
  }
  return Number(one) - Number(two);
}

/** Sorted copy. What has no value goes to the end in both directions. */
export function sortRows<TRow>(
  rows: readonly TRow[],
  columns: readonly DataColumn<TRow>[],
  sort: DataSort | null,
) {
  const read = columns.find(({ id }) => id === sort?.id)?.value;
  if (!sort || !read) return rows;
  const sign = sort.direction === "ascending" ? 1 : -1;
  return rows
    .map((row) => ({ row, value: read(row) }))
    .toSorted((one, two) => {
      const [gone, missing] = [isMissing(one.value), isMissing(two.value)];
      if (gone || missing) return Number(gone) - Number(missing);
      return sign * compare(one.value, two.value);
    })
    .map(({ row }) => row);
}

/** One press goes up, two go down, three give the first order back. */
export function nextSort(sort: DataSort | null, id: string): DataSort | null {
  if (sort?.id !== id) return { id, direction: "ascending" };
  return sort.direction === "ascending"
    ? { id, direction: "descending" }
    : null;
}

export const writeValue = (value: Comparable) =>
  value instanceof Date ? value.toLocaleDateString() : String(value ?? "");
