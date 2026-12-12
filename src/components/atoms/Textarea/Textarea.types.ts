import type { Ref, TextareaHTMLAttributes } from "react";

import type { FieldOwnProps } from "@/components/atoms/Field";

export interface TextareaProps
  extends FieldOwnProps, TextareaHTMLAttributes<HTMLTextAreaElement> {
  onValueChange?: (value: string) => void;
  /** Gets taller as the text grows, where the browser can. */
  autoGrow?: boolean;
  /** Shows how many characters were used, beside the label. */
  showCount?: boolean;
  ref?: Ref<HTMLTextAreaElement>;
}
