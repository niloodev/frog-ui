import type { InputHTMLAttributes, Ref } from "react";

import type { FieldOwnProps } from "@/components/atoms/Field";

export interface SliderProps
  extends
    FieldOwnProps,
    Omit<
      InputHTMLAttributes<HTMLInputElement>,
      "type" | "value" | "defaultValue" | "min" | "max" | "size"
    > {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  /** Shows the value beside the label. A function adds units. */
  showValue?: boolean | ((value: number) => string);
  ref?: Ref<HTMLInputElement>;
}
