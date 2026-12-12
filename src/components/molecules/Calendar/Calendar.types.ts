import type { HTMLAttributes, Ref } from "react";

export interface CalendarProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "defaultValue" | "children"
> {
  /** Accessible name, such as "Release day". */
  label: string;
  /** Day as `YYYY-MM-DD`, or `""` for none. No time, no time zone. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** First day that can be chosen, as `YYYY-MM-DD`. */
  min?: string;
  max?: string;
  /** Says which other days cannot be chosen. */
  isDayOff?: (day: string) => boolean;
  /** Shows the month and takes nothing. */
  disabled?: boolean;
  /** Month to open on when nothing is chosen. The default is today. */
  defaultMonth?: string;
  /** Language of the names, such as `pt-BR`. */
  locale?: string;
  /** 0 is Sunday. */
  weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  /** Puts the focus on the day when it shows up. */
  autoFocus?: boolean;
  previousYearLabel?: string;
  previousMonthLabel?: string;
  nextMonthLabel?: string;
  nextYearLabel?: string;
  /** Added to the month, which opens the twelve months. */
  chooseMonthLabel?: string;
  /** Added to the year, which opens the years. */
  chooseYearLabel?: string;
  ref?: Ref<HTMLDivElement>;
}
