import type { InputHTMLAttributes, Ref } from "react";

import type { FieldOwnProps } from "@/components/atoms";

export interface PinInputProps
  extends
    FieldOwnProps,
    Omit<
      InputHTMLAttributes<HTMLInputElement>,
      "size" | "type" | "value" | "defaultValue" | "maxLength"
    > {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Runs once every box is filled. */
  onComplete?: (value: string) => void;
  /** How many characters. */
  length?: number;
  /** What each box takes. */
  characters?: "digits" | "letters";
  /** The boxes share the whole width. */
  block?: boolean;
  /** Hides what was typed. */
  masked?: boolean;
  ref?: Ref<HTMLInputElement>;
}
