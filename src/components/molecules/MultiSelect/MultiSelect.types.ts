import type { InputHTMLAttributes, Ref, ReactNode } from "react";

import type { FieldOwnProps } from "@/components/atoms";
import type { OptionListProps } from "@/components/molecules/Combobox";

export interface MultiSelectProps
  extends
    OptionListProps,
    FieldOwnProps,
    Omit<
      InputHTMLAttributes<HTMLInputElement>,
      "size" | "type" | "value" | "defaultValue" | "max"
    > {
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (value: string[]) => void;
  /** How many can be chosen. */
  max?: number;
  /** Takes the place of the hint once nothing else fits. */
  fullLabel?: ReactNode;
  /** Name of the button that takes a choice out. */
  removeLabel?: (label: string) => string;
  ref?: Ref<HTMLInputElement>;
}
