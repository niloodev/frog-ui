import type { InputHTMLAttributes, Ref } from "react";

export interface TerminalPromptProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "size" | "type" | "value" | "defaultValue" | "prefix"
> {
  /** Gets the command without spaces around it, on Enter. */
  onCommand: (command: string) => void;
  /** Accessible name of the field. */
  label?: string;
  /** Symbol before the text. */
  prompt?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  ref?: Ref<HTMLInputElement>;
}
