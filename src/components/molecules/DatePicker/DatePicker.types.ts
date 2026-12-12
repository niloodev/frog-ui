import type { InputProps } from "@/components/atoms";
import type { CalendarProps } from "@/components/molecules/Calendar";

export interface DatePickerProps
  extends
    Omit<
      InputProps,
      "type" | "value" | "defaultValue" | "onValueChange" | "suffix"
    >,
    Pick<
      CalendarProps,
      "isDayOff" | "defaultMonth" | "locale" | "weekStartsOn"
    > {
  /** Day as `YYYY-MM-DD`, or `""` for none. No time, no time zone. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  min?: string;
  max?: string;
  /** Keeps the calendar in the page, always open under the field. */
  inline?: boolean;
  /** Said when the day typed is before `min` or after `max`, already written out. */
  rangeLabel?: (limits: { min?: string; max?: string }) => string;
  /** Said when `isDayOff` refuses the day typed. */
  dayOffLabel?: string;
  /** Name of the button that opens the calendar. */
  openLabel?: string;
  /** Names of the buttons inside the calendar, in other languages. */
  calendarLabels?: Pick<
    CalendarProps,
    | "previousYearLabel"
    | "previousMonthLabel"
    | "nextMonthLabel"
    | "nextYearLabel"
    | "chooseMonthLabel"
    | "chooseYearLabel"
  >;
}
