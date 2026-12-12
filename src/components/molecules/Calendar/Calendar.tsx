"use client";

import type { ReactNode } from "react";

import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
  IconButton,
} from "@/components/atoms";
import { cx } from "@/tools";

import { useCalendar } from "./Calendar.hook";
import type { CalendarProps } from "./Calendar.types";
import { addMonths, writeDay, writeYear } from "./Calendar.utils";
import { PeriodGrid } from "./subcomponents";

/** A month to pick a day from. Arrows walk the days, Page Up and Page Down the months. */
export function Calendar({
  label,
  value,
  defaultValue,
  onValueChange,
  min,
  max,
  isDayOff,
  disabled,
  defaultMonth,
  locale = "en",
  weekStartsOn,
  autoFocus,
  previousYearLabel = "Previous year",
  previousMonthLabel = "Previous month",
  nextMonthLabel = "Next month",
  nextYearLabel = "Next year",
  chooseMonthLabel = "choose another month",
  chooseYearLabel = "choose another year",
  className,
  ref,
  ...props
}: CalendarProps) {
  const { rootRef, ...calendar } = useCalendar({
    value,
    defaultValue,
    onValueChange,
    min,
    max,
    isDayOff,
    disabled,
    defaultMonth,
    weekStartsOn,
    autoFocus,
    ref,
  });
  const { view, month, year, firstYear } = calendar;
  const weekdays = calendar.weeks[0]!.map((day) =>
    writeDay(day, locale, { weekday: "short" }).replace(".", ""),
  );
  const letters = weekdays.map((name) => name.slice(0, 2));
  const weekdayNames = new Set(letters).size < 7 ? weekdays : letters;
  const heading = {
    days: writeDay(calendar.cursor, locale, { month: "long", year: "numeric" }),
    months: String(year),
    years: `${firstYear} - ${firstYear + 11}`,
  }[view];

  const turnKey = (name: string, months: number, icon: ReactNode) => {
    const there = addMonths(calendar.cursor, months).slice(0, 7);
    const from = firstYear + months / 12;
    const off =
      disabled ||
      (view === "years"
        ? calendar.isOutside(
            `${writeYear(from)}-01-01`,
            `${writeYear(from + 11)}-12-31`,
          )
        : calendar.isOutside(`${there}-01`, `${there}-31`));
    return (
      <IconButton
        label={name}
        icon={icon}
        size="sm"
        className={
          view === "days" && Math.abs(months) === 12
            ? "frog-calendar__far"
            : undefined
        }
        aria-disabled={off || undefined}
        onClick={() => !off && calendar.turn(months)}
      />
    );
  };
  const leap = view === "years" ? 144 : 12;

  return (
    <div
      ref={rootRef}
      role="group"
      aria-label={label}
      data-disabled={disabled || undefined}
      data-ready={calendar.ready || undefined}
      className={cx("frog-calendar", className)}
      {...props}
    >
      <div className="frog-calendar__head">
        {turnKey(previousYearLabel, -leap, <ChevronsLeftIcon />)}
        {view === "days" &&
          turnKey(previousMonthLabel, -1, <ChevronLeftIcon />)}
        <button
          type="button"
          aria-expanded={view !== "days"}
          aria-disabled={disabled || undefined}
          className="frog-calendar__month"
          onClick={() => !disabled && calendar.widen()}
        >
          <span id={`${calendar.id}-month`} aria-live="polite">
            {heading}
          </span>
          {view !== "years" && (
            <span className="frog-sr-only">
              , {view === "days" ? chooseMonthLabel : chooseYearLabel}
            </span>
          )}
        </button>
        {view === "days" && turnKey(nextMonthLabel, 1, <ChevronRightIcon />)}
        {turnKey(nextYearLabel, leap, <ChevronsRightIcon />)}
      </div>
      {view === "years" && (
        <PeriodGrid
          label={heading}
          periods={Array.from({ length: 12 }, (_, index) => ({
            id: firstYear + index,
            label: String(firstYear + index),
            current: firstYear + index === year,
            disabled: calendar.isOutside(
              `${writeYear(firstYear + index)}-01-01`,
              `${writeYear(firstYear + index)}-12-31`,
            ),
          }))}
          onPick={calendar.chooseYear}
          onTurn={(direction) => calendar.turn(direction * leap)}
        />
      )}
      {view === "months" && (
        <PeriodGrid
          label={heading}
          periods={Array.from({ length: 12 }, (_, index) => {
            const there = `${writeYear(year)}-${String(index + 1).padStart(2, "0")}`;
            return {
              id: index + 1,
              label: writeDay(`${there}-01`, locale, {
                month: "short",
              }).replace(".", ""),
              current: there === month,
              disabled: calendar.isOutside(`${there}-01`, `${there}-31`),
            };
          })}
          onPick={calendar.chooseMonth}
          onTurn={(direction) => calendar.turn(direction * leap)}
        />
      )}
      {view === "days" && (
        <table
          role="grid"
          aria-labelledby={`${calendar.id}-month`}
          className="frog-calendar__grid"
          onKeyDown={calendar.onKeyDown}
        >
          <thead>
            <tr>
              {calendar.weeks[0]!.map((day, index) => (
                <th
                  key={day}
                  scope="col"
                  abbr={writeDay(day, locale, { weekday: "long" })}
                  className="frog-calendar__weekday"
                >
                  {weekdayNames[index]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {calendar.weeks.map((week) => (
              <tr key={week[0]}>
                {week.map((day) => (
                  <td
                    key={day}
                    role="gridcell"
                    aria-selected={day === calendar.chosen}
                    className="frog-calendar__cell"
                  >
                    <button
                      type="button"
                      data-day={day}
                      tabIndex={day === calendar.cursor ? 0 : -1}
                      aria-label={writeDay(day, locale, { dateStyle: "full" })}
                      aria-current={day === calendar.today ? "date" : undefined}
                      aria-disabled={calendar.isOff(day) || undefined}
                      data-beyond={calendar.isOutside(day, day) || undefined}
                      data-outside={
                        day.slice(0, 7) !== calendar.month || undefined
                      }
                      className="frog-calendar__day"
                      onClick={() => calendar.choose(day)}
                    >
                      {Number(day.slice(8))}
                    </button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
