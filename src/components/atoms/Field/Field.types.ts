import type { HTMLAttributes, ReactNode, Ref } from "react";

export interface FieldOwnProps {
  /** Visible name. Without it, pass `aria-label` to the control. */
  label?: ReactNode;
  /** Help that stays visible. */
  hint?: ReactNode;
  /** Says what is wrong and how to fix it. Replaces the hint. */
  error?: ReactNode;
}

export interface FieldProps
  extends FieldOwnProps, HTMLAttributes<HTMLDivElement> {
  /** Id of the control inside. */
  controlId: string;
  /** Shown at the end of the label, such as a counter. */
  aside?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}
