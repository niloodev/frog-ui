import type { HTMLAttributes, Ref } from "react";

export type RatingShape = "star" | "heart";

export interface RatingProps extends Omit<
  HTMLAttributes<HTMLElement>,
  "defaultValue" | "onChange"
> {
  /** Accessible name, such as "Your rating". */
  label: string;
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  max?: number;
  /** Shows the value, decimals included, without letting anyone change it. */
  readOnly?: boolean;
  disabled?: boolean;
  /** Picking the chosen score again (a press, or Space), Delete or Backspace take it back to zero, as when nothing was rated. */
  clearable?: boolean;
  /** Words for a score of zero, announced and shown with `showValue`. Defaults to "No rating". */
  emptyLabel?: string;
  /** Shows the label above the stars, like the label of a field. */
  showLabel?: boolean;
  /** Shows the number beside the stars. */
  showValue?: boolean;
  /** Field name, for forms. */
  name?: string;
  size?: "sm" | "md" | "lg";
  shape?: RatingShape;
  /** Words for a score, in other languages. Each option and the total use it. */
  scoreLabel?: (score: number, max: number) => string;
  ref?: Ref<HTMLElement>;
}
