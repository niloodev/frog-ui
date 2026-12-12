import { useState } from "react";

import { TITLES } from "./library.data";
import type { Title } from "./library.data";

export type View = "grid" | "list";
export type Order = "recent" | "title" | "rating";

const FIRST_ROW = 5;

export function useLibrary() {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [view, setView] = useState<View>("grid");
  const [order, setOrder] = useState<Order>("recent");
  const [titles, setTitles] = useState(TITLES);
  const [before, setBefore] = useState<Title[]>();
  const [everything, setEverything] = useState(false);

  const count = (id: string) =>
    titles.filter((item) => item.status === id || item.kind === id).length;

  const found = titles.filter(
    (item) =>
      (filter === "all" || item.status === filter || item.kind === filter) &&
      item.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  if (order === "title") found.sort((a, b) => a.name.localeCompare(b.name));
  if (order === "rating") found.sort((a, b) => b.rating - a.rating);

  const browsing = filter === "all" && query === "";
  const shown = browsing && !everything ? found.slice(0, FIRST_ROW) : found;

  const advance = (name: string) => {
    setBefore(titles);
    setTitles(
      titles.map((item) => {
        if (item.name !== name || item.seen >= item.total) return item;
        const seen = item.seen + 1;
        return seen === item.total
          ? { ...item, seen, status: "Finished" }
          : { ...item, seen };
      }),
    );
  };

  const undo = () => {
    if (before) setTitles(before);
    setBefore(undefined);
  };

  const reset = () => {
    setFilter("all");
    setQuery("");
  };

  return {
    filter,
    setFilter,
    query,
    setQuery,
    view,
    setView,
    order,
    setOrder,
    count,
    found,
    shown,
    browsing,
    showEverything: () => setEverything(true),
    advance,
    undo: before && undo,
    reset,
    watching: titles.filter((item) => item.status === "Watching"),
  };
}
