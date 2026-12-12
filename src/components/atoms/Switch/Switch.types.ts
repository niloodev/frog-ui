import type { InputHTMLAttributes, ReactNode, Ref } from "react";

export interface SwitchProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "size" | "type"
> {
  /** Visible name. Without it, pass `aria-label`. */
  label?: ReactNode;
  description?: ReactNode;
  /** `end` pushes the switch to the far side, for rows of settings. */
  side?: "start" | "end";
  onCheckedChange?: (checked: boolean) => void;
  ref?: Ref<HTMLInputElement>;
}
