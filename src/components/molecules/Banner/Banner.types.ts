import type { HTMLAttributes, ReactNode, Ref } from "react";

import type { AlertTone } from "@/components/atoms";

export interface BannerProps extends HTMLAttributes<HTMLElement> {
  tone?: AlertTone;
  /** Accessible name of the region. */
  label?: string;
  /** Replaces the icon of the tone. Pass `null` for none. */
  icon?: ReactNode;
  /** A button or a link at the end. */
  action?: ReactNode;
  /** Stays at the top while the page scrolls. */
  sticky?: boolean;
  /** Shows a close button. */
  onDismiss?: () => void;
  dismissLabel?: string;
  ref?: Ref<HTMLElement>;
}
