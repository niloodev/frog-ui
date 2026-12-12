import type { InputProps } from "@/components/atoms";

export interface CopyFieldProps extends Omit<
  InputProps,
  | "value"
  | "defaultValue"
  | "onValueChange"
  | "onChange"
  | "suffix"
  | "type"
  | "readOnly"
> {
  /** Text to copy. */
  value: string;
  copyLabel?: string;
  /** Said after copying. */
  copiedLabel?: string;
  /** Said when the browser refuses. The text is already selected by then. */
  failedLabel?: string;
}
