import type { InputHTMLAttributes, ReactNode, Ref } from "react";

export interface CheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "size" | "type"
> {
  /** Visible name. Without it, pass `aria-label`. */
  label?: ReactNode;
  description?: ReactNode;
  /** Some of the items it stands for are checked. */
  indeterminate?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  ref?: Ref<HTMLInputElement>;
}
