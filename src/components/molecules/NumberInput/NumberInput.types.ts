import type { InputProps } from "@/components/atoms";

export interface NumberInputProps extends Omit<
  InputProps,
  | "type"
  | "value"
  | "defaultValue"
  | "onValueChange"
  | "suffix"
  | "min"
  | "max"
  | "step"
> {
  /** `null` is an empty field. */
  value?: number | null;
  defaultValue?: number | null;
  onValueChange?: (value: number | null) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Written after the number, such as "GB". */
  unit?: string;
  increaseLabel?: string;
  decreaseLabel?: string;
}
