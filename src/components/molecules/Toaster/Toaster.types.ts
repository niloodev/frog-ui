import type { HTMLAttributes, ReactNode, Ref } from "react";

import type { AlertTone } from "@/components/atoms";

export interface ToastOptions {
  title: ReactNode;
  description?: ReactNode;
  tone?: AlertTone;
  /** One thing to do about it, such as undoing. */
  action?: { label: string; onClick: () => void };
  /** Milliseconds on screen. `Infinity` stays until someone closes it, which is the default for `danger` and for messages with an `action`. */
  duration?: number;
}

export interface ToastEntry extends ToastOptions {
  id: number;
}

export interface ToasterProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
> {
  placement?: "bottom-right" | "bottom-center" | "top-right" | "top-center";
  /** How many show at once. The others wait. */
  limit?: number;
  /** Accessible name of the region. */
  label?: string;
  dismissLabel?: string;
  ref?: Ref<HTMLDivElement>;
}
