import type { HTMLAttributes, ReactNode, Ref } from "react";

export type AlertTone = "info" | "success" | "warning" | "danger";

export interface AlertProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "title"
> {
  tone?: AlertTone;
  title?: ReactNode;
  /** Replaces the icon of the tone. Pass `null` for none. */
  icon?: ReactNode;
  /** Buttons or links shown under the text. */
  action?: ReactNode;
  /** Shows a close button. */
  onDismiss?: () => void;
  dismissLabel?: string;
  ref?: Ref<HTMLDivElement>;
}
