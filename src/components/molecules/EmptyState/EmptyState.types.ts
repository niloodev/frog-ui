import type { HTMLAttributes, ReactNode, Ref } from "react";

import type { HeadingLevel } from "@/components/atoms";

export interface EmptyStateProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "title"
> {
  /** What is missing, such as "No saves yet". */
  title: ReactNode;
  titleLevel?: HeadingLevel;
  /** A drawing or an icon. Decorative. */
  art?: ReactNode;
  /** The way out: a button or a link. */
  action?: ReactNode;
  /** Dashed outline, for a place where something will go. */
  outlined?: boolean;
  ref?: Ref<HTMLDivElement>;
}
