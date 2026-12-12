import type { ReactNode, Ref, SelectHTMLAttributes } from "react";

import type { FieldOwnProps } from "@/components/atoms/Field";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps
  extends
    FieldOwnProps,
    Omit<SelectHTMLAttributes<HTMLSelectElement>, "size" | "multiple"> {
  /** Plain strings work when the value is the label. */
  options: readonly (SelectOption | string)[];
  onValueChange?: (value: string) => void;
  /** First choice that does not count as an answer. */
  placeholder?: string;
  icon?: ReactNode;
  size?: "sm" | "md" | "lg";
  ref?: Ref<HTMLSelectElement>;
}
