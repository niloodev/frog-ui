"use client";

import {
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import type { KeyboardEvent } from "react";

import { useControllableState, useFormReset } from "@/hooks";

import type { CalendarProps } from "./Calendar.types";
import {
  addDays,
  addMonths,
  clampDay,
  FIRST_DAY,
  isDay,
  LAST_DAY,
  localToday,
  placeInWeek,
  weeksOf,
} from "./Calendar.utils";

const YEARS = 12;

type CalendarView = "days" | "months" | "years";

const WIDER = { days: "months", months: "years", years: "days" } as const;

const ON_THE_SERVER = "2000-01-01";
const never = () => () => undefined;

export function useCalendar({
  value,
  defaultValue = "",
  onValueChange,
  min,
  max,
  isDayOff,
  disabled = false,
  defaultMonth,
  weekStartsOn = 0,
  autoFocus = false,
  ref,
}: Pick<
  CalendarProps,
  | "value"
  | "defaultValue"
  | "onValueChange"
  | "min"
  | "max"
  | "isDayOff"
  | "disabled"
  | "defaultMonth"
  | "weekStartsOn"
  | "autoFocus"
  | "ref"
>) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => rootRef.current!);
  const shouldFocus = useRef(autoFocus);

  const today = useSyncExternalStore(never, localToday, () => ON_THE_SERVER);
  const [chosen, setChosen, resetChosen] = useControllableState({
    value,
    defaultValue,
    onChange: onValueChange,
  });
  const [walked, setWalked] = useState<string>();
  const [view, setView] = useState<CalendarView>("days");

  useFormReset(rootRef, () => {
    resetChosen();
    setWalked(undefined);
    setView("days");
  });

  const first = min && min > FIRST_DAY ? min : FIRST_DAY;
  const last = max && max < LAST_DAY ? max : LAST_DAY;
  const opening = defaultMonth ? `${defaultMonth.slice(0, 7)}-01` : today;
  const start = isDay(chosen) ? chosen : isDay(opening) ? opening : today;
  const cursor = clampDay(walked ?? start, first, last);
  const [seen, setSeen] = useState(chosen);
  if (seen !== chosen) {
    setSeen(chosen);
    setWalked(isDay(chosen) ? undefined : cursor);
  }
  const month = cursor.slice(0, 7);
  const year = Number(month.slice(0, 4));
  const firstYear = year - (year % YEARS);

  useEffect(() => {
    if (!shouldFocus.current || view !== "days") return;
    shouldFocus.current = false;
    rootRef.current
      ?.querySelector<HTMLElement>(`[data-day="${cursor}"]`)
      ?.focus();
  }, [cursor, view]);

  const isOff = (day: string) =>
    disabled || clampDay(day, first, last) !== day || Boolean(isDayOff?.(day));

  const walk = (day: string) => {
    const next = clampDay(day, first, last);
    shouldFocus.current = next !== cursor;
    setWalked(next);
  };

  const choose = (day: string) => {
    setWalked(day);
    if (!isOff(day)) setChosen(day);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const place = placeInWeek(cursor, weekStartsOn);
    const moves: Record<string, () => string> = {
      ArrowLeft: () => addDays(cursor, -1),
      ArrowRight: () => addDays(cursor, 1),
      ArrowUp: () => addDays(cursor, -7),
      ArrowDown: () => addDays(cursor, 7),
      Home: () => addDays(cursor, -place),
      End: () => addDays(cursor, 6 - place),
      PageUp: () => addMonths(cursor, event.shiftKey ? -12 : -1),
      PageDown: () => addMonths(cursor, event.shiftKey ? 12 : 1),
    };
    const move = moves[event.key];
    if (!move || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    walk(move());
  };

  return {
    id,
    rootRef,
    today,
    ready: today !== ON_THE_SERVER,
    chosen,
    cursor,
    month,
    weeks: weeksOf(month, weekStartsOn),
    isOff,
    choose,
    onKeyDown,
    view,
    year,
    firstYear,
    widen: () => {
      shouldFocus.current = view === "years";
      setView(WIDER[view]);
    },
    chooseYear: (next: number) => {
      setWalked(addMonths(cursor, (next - year) * 12));
      setView("months");
    },
    chooseMonth: (next: number) => {
      shouldFocus.current = true;
      setWalked(addMonths(cursor, next - Number(month.slice(5))));
      setView("days");
    },
    turn: (months: number) => setWalked(addMonths(cursor, months)),
    isOutside: (from: string, to: string) => to < first || from > last,
  };
}
