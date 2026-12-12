import type { HTMLAttributes, ReactNode, Ref } from "react";

import type { FieldOwnProps } from "@/components/atoms";

export interface RadioOption {
  value: string;
  label: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
}

export interface RadioGroupProps
  extends
    Omit<FieldOwnProps, "label">,
    Omit<
      HTMLAttributes<HTMLFieldSetElement>,
      "onChange" | "defaultValue" | "children"
    > {
  /** Question the options answer. */
  label: ReactNode;
  options: readonly RadioOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Field name, for forms. */
  name?: string;
  required?: boolean;
  disabled?: boolean;
  /** `cards` gives each option a box to press, for choices that need explaining. */
  variant?: "list" | "cards";
  /** Side by side while there is room. */
  inline?: boolean;
  ref?: Ref<HTMLFieldSetElement>;
}
