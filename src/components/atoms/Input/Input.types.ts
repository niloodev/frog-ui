import type { InputHTMLAttributes, ReactNode, Ref } from "react";

import type { FieldOwnProps } from "@/components/atoms/Field";

export interface InputProps
  extends FieldOwnProps, Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  onValueChange?: (value: string) => void;
  size?: "sm" | "md" | "lg";
  /** Decorative element at the start, such as an icon or `>`. */
  icon?: ReactNode;
  /** Element at the end, such as a button or a unit. */
  suffix?: ReactNode;
  ref?: Ref<HTMLInputElement>;
}
