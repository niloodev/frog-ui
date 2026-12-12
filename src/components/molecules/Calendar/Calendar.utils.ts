const DAY = 24 * 60 * 60 * 1000;
const WEEKS = 6;

const toDate = (day: string) => new Date(`${day}T00:00:00Z`);
const toDay = (date: Date) => date.toISOString().slice(0, 10);

export const isDay = (text: string | undefined): text is string =>
  /^\d{4}-\d{2}-\d{2}$/.test(text ?? "") &&
  !Number.isNaN(toDate(text!).getTime()) &&
  toDay(toDate(text!)) === text;

export const addDays = (day: string, count: number) =>
  toDay(new Date(toDate(day).getTime() + count * DAY));

/** The ends of what four digits of a year can write, with room for six weeks. */
export const FIRST_DAY = "0001-01-01";
export const LAST_DAY = "9999-11-30";

export const writeYear = (year: number) => String(year).padStart(4, "0");

/** Same day of another month, or its last one when it is shorter. */
export function addMonths(day: string, count: number) {
  const months = Number(day.slice(0, 4)) * 12 + Number(day.slice(5, 7)) - 1;
  const next = Math.min(Math.max(months + count, 12), 9999 * 12 + 10);
  const month = `${writeYear(Math.floor(next / 12))}-${String((next % 12) + 1).padStart(2, "0")}`;
  const last = toDate(`${month}-01`);
  last.setUTCMonth(last.getUTCMonth() + 1, 0);
  const place = Math.min(Number(day.slice(8)), last.getUTCDate());
  return `${month}-${String(place).padStart(2, "0")}`;
}

export const clampDay = (day: string, min?: string, max?: string) =>
  min && day < min ? min : max && day > max ? max : day;

/** Days since the week started. */
export const placeInWeek = (day: string, weekStartsOn: number) =>
  (toDate(day).getUTCDay() - weekStartsOn + 7) % 7;

/** Six weeks around a month, always the same height. */
export function weeksOf(month: string, weekStartsOn: number) {
  const first = `${month}-01`;
  const start = addDays(first, -placeInWeek(first, weekStartsOn));
  return Array.from({ length: WEEKS }, (_, week) =>
    Array.from({ length: 7 }, (_, index) => addDays(start, week * 7 + index)),
  );
}

const formats = new Map<string, Intl.DateTimeFormat>();

export function writeDay(
  day: string,
  locale: string,
  format: Intl.DateTimeFormatOptions,
) {
  const key = `${locale} ${JSON.stringify(format)}`;
  const known = formats.get(key);
  const writer =
    known ?? new Intl.DateTimeFormat(locale, { ...format, timeZone: "UTC" });
  if (!known) formats.set(key, writer);
  return writer.format(toDate(day));
}

/** Today where the person is, not in Greenwich. */
export function localToday() {
  const now = new Date();
  return toDay(
    new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())),
  );
}
