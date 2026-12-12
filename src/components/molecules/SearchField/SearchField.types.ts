import type { InputProps } from "@/components/atoms/Input";

export interface SearchFieldProps extends Omit<
  InputProps,
  "type" | "icon" | "suffix" | "value" | "defaultValue"
> {
  value?: string;
  defaultValue?: string;
  /** Keys shown while the field is empty, such as `["Ctrl", "K"]`. */
  shortcut?: readonly string[];
  clearLabel?: string;
}
