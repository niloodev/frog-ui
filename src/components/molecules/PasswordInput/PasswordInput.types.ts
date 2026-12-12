import type { InputProps } from "@/components/atoms";

export interface PasswordInputProps extends Omit<
  InputProps,
  "type" | "suffix"
> {
  /** Name of the button that shows what was typed. */
  revealLabel?: string;
  /** Warning while Caps Lock is on. Takes the place of the hint. */
  capsLockLabel?: string;
}
