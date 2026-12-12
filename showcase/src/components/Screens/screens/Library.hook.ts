import { toast } from "@niloodev/frog-ui";
import { useEffect, useRef, useState } from "react";

import { TITLES } from "./library.data";
import type { Kind, Status, Title } from "./library.data";

export type View = "grid" | "list";
export type Order = "recent" | "title" | "rating";

const FIRST_ROW = 5;

export const isOver = (item: Title) => item.seen >= item.total;

export function useLibrary() {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [view, setView] = useState<View>("grid");
  const [order, setOrder] = useState<Order>("recent");
  const [titles, setTitles] = useState(TITLES);
  const [hideFinished, setHideFinished] = useState(false);
  const [leastStars, setLeastStars] = useState(0);
  const [ratings, setRatings] = useState(true);
  const [openName, setOpenName] = useState<string>();
  const [goingName, setGoingName] = useState<string>();
  const lastToast = useRef(0);
  useEffect(() => () => toast.dismiss(lastToast.current), []);
  const [everything, setEverything] = useState(false);

  const count = (id: string) =>
    titles.filter((item) => item.status === id || item.kind === id).length;

  const found = titles.filter(
    (item) =>
      (filter === "all" || item.status === filter || item.kind === filter) &&
      !(hideFinished && item.status === "Finished") &&
      item.rating >= leastStars &&
      item.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  if (order === "title") found.sort((a, b) => a.name.localeCompare(b.name));
  if (order === "rating") found.sort((a, b) => b.rating - a.rating);

  const browsing = filter === "all" && query === "";
  const shown = browsing && !everything ? found.slice(0, FIRST_ROW) : found;

  const announce = (title: string, undo: () => void, description?: string) => {
    toast.dismiss(lastToast.current);
    lastToast.current = toast({
      tone: "success",
      title,
      description,
      action: { label: "Undo", onClick: undo },
    });
  };
  const patch = (name: string, values: Partial<Title>) =>
    setTitles((all) =>
      all.map((item) => (item.name === name ? { ...item, ...values } : item)),
    );

  const advance = (name: string) => {
    const item = titles.find((other) => other.name === name);
    if (!item || isOver(item)) return;
    const { seen: before, status, last } = item;
    const seen = item.kind === "Film" ? item.total : before + 1;
    const over = seen === item.total;
    patch(name, {
      seen,
      last: "Just now",
      status: over ? "Finished" : "Watching",
    });
    announce(
      over ? `${name} is finished` : `${name}, ${seen} of ${item.total}`,
      () => patch(name, { seen: before, status, last }),
      over ? "Nothing left but the credits." : undefined,
    );
  };
  const move = (name: string, status: Status) => {
    const item = titles.find((other) => other.name === name);
    if (!item || item.status === status) return;
    const { seen, status: before } = item;
    const again = before === "Finished" ? 0 : seen;
    patch(name, { status, seen: status === "Finished" ? item.total : again });
    announce(`${name} moved to ${status}`, () =>
      patch(name, { seen, status: before }),
    );
  };
  const rate = (name: string, rating: number) => patch(name, { rating });
  const remove = (name: string) => {
    const place = titles.findIndex((item) => item.name === name);
    const item = titles[place];
    if (!item) return;
    setOpenName(undefined);
    setTitles((all) => all.filter((other) => other !== item));
    announce(
      `${name} is gone`,
      () => setTitles((all) => all.toSpliced(place, 0, item)),
      "Someone will find it behind the sofa.",
    );
  };
  const add = (name: string, kind: Kind) => {
    setTitles((all) => [
      {
        name,
        kind,
        status: "Backlog",
        year: new Date().getFullYear(),
        seen: 0,
        total: kind === "Film" ? 90 : 8,
        unit: kind === "Film" ? "min" : "eps",
        rating: 0,
        tape: "Your handwriting",
      },
      ...all,
    ]);
    announce(`${name} is in the backlog`, () =>
      setTitles((all) => all.filter((item) => item.name !== name)),
    );
  };
  const rated = titles.filter((item) => item.rating > 0);
  const average =
    rated.reduce((sum, item) => sum + item.rating, 0) / (rated.length || 1);

  const reset = () => {
    setFilter("all");
    setQuery("");
    setHideFinished(false);
    setLeastStars(0);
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
    hideFinished,
    setHideFinished,
    leastStars,
    setLeastStars,
    ratings,
    setRatings,
    average: average.toFixed(1),
    advance,
    move,
    rate,
    add,
    remove,
    opened: titles.find((item) => item.name === openName),
    open: setOpenName,
    close: () => setOpenName(undefined),
    going: goingName,
    askToRemove: setGoingName,
    total: titles.length,
    named: (name: string) =>
      titles.find((item) => item.name.toLowerCase() === name.toLowerCase())
        ?.name,
    pick: () => {
      const waiting = titles.filter((item) => item.status !== "Finished");
      setOpenName(waiting[Math.floor(Math.random() * waiting.length)]?.name);
    },
    reset,
    watching: titles.filter((item) => item.status === "Watching"),
  };
}

export type LibraryState = ReturnType<typeof useLibrary>;
