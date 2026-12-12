import type { ReactNode } from "react";

import type { AlertTone } from "@/components/atoms";
import type { DialogProps } from "@/components/molecules/Dialog";

export interface AlertDialogProps extends Omit<
  DialogProps,
  "footer" | "dismissible" | "escapable" | "closeLabel" | "size"
> {
  /** `danger` also paints the button that confirms. */
  tone?: AlertTone;
  /** Replaces the icon of the tone, such as a trash can. */
  icon?: ReactNode;
  /** A verb that says what will happen, such as "Delete save". */
  confirmLabel?: string;
  cancelLabel?: string;
  /** When it returns a promise, the dialog waits for it, and stays open if it fails. */
  onConfirm?: () => void | Promise<unknown>;
  /** Gets what went wrong, with the dialog still open to try again. */
  onError?: (error: unknown) => void;
}
