import type { HTMLAttributes, ReactNode, Ref } from "react";

import type { Tone } from "@/tools";

export interface DataColumn<TRow> {
  id: string;
  label: string;
  /** What to compare when sorting, and to show without `render`. */
  value?: (row: TRow) => string | number | boolean | Date | null | undefined;
  /** How it looks. */
  render?: (row: TRow) => ReactNode;
  /** Lets the person sort by it. Needs `value`. */
  sortable?: boolean;
  /** Numbers read better at the end. */
  align?: "start" | "center" | "end";
  /** CSS width, such as `8rem`. With `overflow`, the narrowest it gets. Never from a stranger. */
  width?: string;
  /**
   * What long content does when there is no room: `wrap` breaks the line, `truncate` cuts it with an ellipsis
   * and keeps the whole text of `value` on hover, taking the room the other columns leave. Show the whole text
   * somewhere a keyboard reaches too, such as the page the row opens. Without it, the text stays on one line.
   * A `virtual` table always cuts.
   */
  overflow?: "wrap" | "truncate";
}

export interface DataSort {
  id: string;
  direction: "ascending" | "descending";
}

export interface DataTableLabels {
  /** Box that chooses every row in sight. In a `virtual` table without pages, it is `selectEvery`. */
  selectAll?: string;
  selectRow?: (name: string) => string;
  selected?: (count: number) => string;
  /** Button that lets go of every chosen row. */
  clear?: string;
  /** Button that chooses the rows of the other pages too. */
  selectEvery?: (total: number) => string;
  /** How many rows there are, when they fit in one page. */
  count?: (total: number) => string;
  /** Which rows are in sight, while nothing is chosen. */
  range?: (first: number, last: number, total: number) => string;
  loading?: string;
  /** Names the group of page buttons. */
  pagination?: string;
  previousPage?: string;
  nextPage?: string;
  /** Names the button of one page. */
  page?: (page: number) => string;
  /** Read aloud when the page changes. */
  pagePlace?: (page: number, count: number) => string;
}

export interface DataTableProps<TRow> extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
> {
  /** Says what it lists. Hide it with `hideCaption` when a title is already there. */
  caption: string;
  hideCaption?: boolean;
  /** The first one names the row. Keep the same array between renders (a constant or `useMemo`), or every row draws again. */
  columns: readonly DataColumn<TRow>[];
  rows: readonly TRow[];
  rowId: (row: TRow) => string;
  sort?: DataSort | null;
  defaultSort?: DataSort | null;
  onSortChange?: (sort: DataSort | null) => void;
  /** The rows already come sorted, such as from a server. */
  sorted?: boolean;
  /** Puts a box on each row. */
  selectable?: boolean;
  /** Ids of the chosen rows. */
  selected?: readonly string[];
  defaultSelected?: readonly string[];
  onSelectedChange?: (selected: string[]) => void;
  /** Shown beside the count while something is chosen. */
  actions?: ReactNode;
  /**
   * Opens a row from a press anywhere on it. The cell that names the row becomes its button, the one stop of the row
   * for Tab, so the first column must not hold another control.
   */
  onRowOpen?: (row: TRow) => void;
  /** Like `onRowOpen`, as a link, so a new tab works too. From a source you trust. */
  rowHref?: (row: TRow) => string | undefined;
  /** Lights a dot before the name of the row. Say the same in words in a cell: a color alone is not read. */
  rowTone?: (row: TRow) => Tone | undefined;
  /** Any CSS color for that dot, such as the color of a game. From a source you trust. Wins over `rowTone`. */
  rowColor?: (row: TRow) => string | undefined;
  /** Splits the rows into pages. */
  pageSize?: number;
  /** Scrolls inside past this height, with the names of the columns in place. */
  maxHeight?: string;
  /**
   * Draws only the rows in sight, for tens of thousands of them. Every row gets the same height,
   * long text is cut, and each column keeps a floor (`width`, or a default) and scrolls sideways below it.
   * The column that names the row takes the room left.
   * Browsers cap the height of one element, so past about 400,000 rows use pages too.
   */
  virtual?: boolean;
  size?: "sm" | "md";
  /** In place of the rows when there are none. */
  empty?: ReactNode;
  /** Draws waiting rows in place of the real ones. */
  loading?: boolean;
  labels?: DataTableLabels;
  ref?: Ref<HTMLDivElement>;
}
