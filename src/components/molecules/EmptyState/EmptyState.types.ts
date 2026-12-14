import type { HTMLAttributes, ReactNode, Ref } from "react";

import type { HeadingLevel } from "@/components/atoms";
import type { Tone } from "@/tools";

export interface EmptyStateProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "title"
> {
  /** What is missing, such as "No saves yet". */
  title: ReactNode;
  titleLevel?: HeadingLevel;
  /** A drawing or an icon. Decorative. */
  art?: ReactNode;
  /** Colors the art, such as `danger` for an empty that is an error. The title still says what happened. */
  tone?: Tone;
  /** The way out: a button or a link. */
  action?: ReactNode;
  /** Dashed outline, for a place where something will go. */
  outlined?: boolean;
  ref?: Ref<HTMLDivElement>;
}
