"use client";

import { CalendarIcon, IconButton, Input } from "@/components/atoms";
import { Calendar, writeDay } from "@/components/molecules/Calendar";
import { cx } from "@/tools";

import { useDatePicker } from "./DatePicker.hook";
import type { DatePickerProps } from "./DatePicker.types";
import { sayRange } from "./DatePicker.utils";

/** A day, typed in the order of the reader's country or picked from a calendar. */
export function DatePicker({
  value,
  defaultValue,
  onValueChange,
  inline = false,
  min,
  max,
  isDayOff,
  defaultMonth,
  locale,
  weekStartsOn,
  rangeLabel = sayRange,
  dayOffLabel = "That day is not open",
  openLabel = "Open the calendar",
  calendarLabels,
  className,
  error,
  onBlur,
  ref,
  ...props
}: DatePickerProps) {
  const { inputRef, popupRef, buttonRef, ...picker } = useDatePicker({
    value,
    defaultValue,
    onValueChange,
    inline,
    min,
    max,
    isDayOff,
    ref,
  });

  const write = (day?: string) =>
    day && writeDay(day, locale ?? "en", { dateStyle: "medium" });
  const problem =
    picker.problem === "range"
      ? rangeLabel({ min: write(min), max: write(max) })
      : picker.problem && dayOffLabel;

  const calendar = (
    <Calendar
      autoFocus={!inline}
      label={
        inline && typeof props.label === "string" ? props.label : openLabel
      }
      value={picker.day}
      onValueChange={picker.choose}
      min={min}
      max={max}
      isDayOff={isDayOff}
      disabled={props.disabled || props.readOnly}
      defaultMonth={defaultMonth}
      locale={locale}
      weekStartsOn={weekStartsOn}
      {...calendarLabels}
    />
  );

  return (
    <div
      data-empty={!picker.day || undefined}
      data-inline={inline || undefined}
      className={cx("frog-date-picker", className)}
    >
      <Input
        ref={inputRef}
        {...props}
        error={error || problem}
        onBlur={(event) => {
          onBlur?.(event);
          picker.check();
        }}
        type="date"
        min={min}
        max={max}
        value={picker.day}
        onValueChange={picker.setDay}
        suffix={
          inline ? (
            <CalendarIcon />
          ) : (
            <IconButton
              ref={buttonRef}
              label={openLabel}
              icon={<CalendarIcon />}
              size="sm"
              aria-haspopup="dialog"
              aria-expanded={picker.open}
              aria-controls={picker.open ? picker.popupId : undefined}
              disabled={props.disabled || props.readOnly}
              className="frog-date-picker__button"
              onClick={() => picker.setOpen(!picker.open)}
            />
          )
        }
      />
      {inline ? (
        calendar
      ) : (
        <div
          ref={popupRef}
          id={picker.popupId}
          popover="manual"
          role="dialog"
          aria-label={openLabel}
          className="frog-date-picker__popup frog-popup"
          onKeyDown={(event) => {
            if (event.key !== "Escape") return;
            event.stopPropagation();
            picker.close();
          }}
          onBlur={(event) => {
            const next = event.relatedTarget;
            if (
              next &&
              next !== buttonRef.current &&
              !event.currentTarget.contains(next)
            ) {
              picker.setOpen(false);
            }
          }}
        >
          {picker.open && calendar}
        </div>
      )}
    </div>
  );
}
